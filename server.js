const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/recklessTheory')
    .then(() => {
        console.log("Database Connected Successfully");
        console.log("Host:", mongoose.connection.host);
    })
    .catch(err => console.error(" MongoDB Connection Error:", err));

// --- SCHEMAS & MODELS ---

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    description: String,
    stock: { type: Number, default: 10 }
});

productSchema.index({ name: 'text', description: 'text' });

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    cart: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: { type: Number, default: 1 }
    }]
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

// --- ROUTES ---

// ✅ NEW: GET ALL / CATEGORY PRODUCTS
app.get('/api/products', async (req, res) => {
    const { category } = req.query;

    try {
        let products;

        if (category) {
            products = await Product.find({
                category: { $regex: new RegExp(`^${category}$`, 'i') }
            });
        } else {
            products = await Product.find();
        }

        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
});

// AUTH
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "User already exists!" });

        const newUser = new User({ username, email, password });
        await newUser.save();

        res.status(201).json({
            message: "Success",
            userId: newUser._id,
            username: newUser.username
        });
    } catch (err) {
        res.status(500).json({ message: "Registration failed" });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email, password });

        if (!user) {
            return res.status(404).json({ message: "Invalid credentials!" });
        }

        res.json({
            message: "Login successful",
            userId: user._id,
            username: user.username
        });
    } catch (err) {
        res.status(500).json({ message: "Login failed" });
    }
});

// SEARCH
app.get('/api/search', async (req, res) => {
    const query = req.query.q;

    try {
        const results = await Product.find(
            { $text: { $search: query } },
            { score: { $meta: "textScore" } }
        ).sort({ score: { $meta: "textScore" } });

        res.json(results);
    } catch (err) {
        res.status(500).json({ error: "Search failed" });
    }
});

// CART
app.post('/api/cart/add', async (req, res) => {
    const { userId, productId } = req.body;

    try {
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $push: { cart: { productId, quantity: 1 } } },
            { new: true }
        );

        res.json(updatedUser.cart);
    } catch {
        res.status(500).json({ error: "Cart add failed" });
    }
});

app.get('/api/cart/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).populate('cart.productId');
        res.json(user.cart);
    } catch {
        res.status(500).json({ error: "Cart fetch failed" });
    }
});

app.post('/api/cart/remove', async (req, res) => {
    const { userId, productId } = req.body;

    try {
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $pull: { cart: { productId } } },
            { new: true }
        );

        res.json(updatedUser.cart);
    } catch {
        res.status(500).json({ error: "Remove failed" });
    }
});

// SERVER
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});