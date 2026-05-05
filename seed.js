const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// 1. Define Product Schema with Text Indexing & Stock
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    stock: { type: Number, default: 10 } // Prepped for $inc stock manager
});

// Enable Search functionality
productSchema.index({ name: 'text', description: 'text' });

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

// 2. Define User Schema for Cart Management
const userSchema = new mongoose.Schema({
    username: String,
    email: { type: String, unique: true },
    cart: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            quantity: { type: Number, default: 1 }
        }
    ]
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

const products = [
    // Men's Clothing
    { name: "Denim Jacket", price: 1200, image: "Denim jacket.jpeg", category: "Men", description: "Classic rugged denim" },
    { name: "Streetwear Hoodie", price: 999, image: "streetwear hoodie.jpeg", category: "Men", description: "Essential urban comfort" },
    { name: "Black Leather Jacket", price: 1800, image: "classy leather jacket.jpeg", category: "Men", description: "Premium leather style" },
    { name: "Casual Shirt", price: 799, image: "casual shirt.jpeg", category: "Men", description: "Breathable everyday wear" },
    { name: "Classic Coat", price: 2500, image: "classic coat.jpeg", category: "Men", description: "Formal luxury winter wear" },
    { name: "White Tee", price: 499, image: "white tee.jpeg", category: "Men", description: "Minimalist cotton essential" },
    { name: "Ripped Jeans", price: 1100, image: "ripped jeans.jpeg", category: "Men", description: "Distressed streetwear denim" },
    { name: "Cargo Pants", price: 999, image: "cargo.jpeg", category: "Men", description: "Multi-pocket tactical pants" },
    { name: "Bomber Jacket", price: 1400, image: "bomber.jpeg", category: "Men", description: "Sporty aesthetic jacket" },

    // Women's Clothing
    { name: "Floral Maxi Dress", price: 1499, image: "floral maxi.jpeg", category: "Women", description: "Elegant floral patterns for summer" },
    { name: "Summer Crop Top", price: 599, image: "crop.jpeg", category: "Women", description: "Trendy and breathable crop top" },
    { name: "Silk Saree", price: 2200, image: "Silks.jpeg", category: "Women", description: "Traditional luxury silk" },
    { name: "Linen Shirt Dress", price: 1299, image: "linen.jpeg", category: "Women", description: "Minimalist and comfy linen" },
    { name: "Denim Skirt", price: 749, image: "denim skirt.jpeg", category: "Women", description: "Classic street-style denim" },
    { name: "Chiffon Top", price: 699, image: "chiffon.jpeg", category: "Women", description: "Lightweight and stylish chiffon" },
    { name: "Embroidered Kurta", price: 999, image: "Kurti.jpeg", category: "Women", description: "Beautiful ethnic embroidery" },
    { name: "Palazzo Pants", price: 899, image: "plazzo.jpeg", category: "Women", description: "Wide-leg comfort" },
    { name: "Party Gown", price: 2799, image: "gown.jpeg", category: "Women", description: "Premium evening wear" },

    // Accessories
    { name: "Minimal Gold Necklace", price: 899, image: "MINIMAL CHAIN NECKLACE.jpeg", category: "Accessories", description: "Delicate gold-plated necklace with minimalist charm." },
    { name: "Leather Sling Bag", price: 1299, image: "bag.jpeg", category: "Accessories", description: "Compact sling bag with multiple pockets and durable strap." },
    { name: "Retro Sunglasses", price: 499, image: "sun.jpeg", category: "Accessories", description: "UV-protected sunglasses with retro frame design." },
    { name: "Canvas Tote", price: 399, image: "tote.jpeg", category: "Accessories", description: "Sturdy canvas tote perfect for daily errands." },
    { name: "Embroidered Cap", price: 299, image: "cap.jpeg", category: "Accessories", description: "Adjustable cap with embroidered logo and premium fabric." },
    { name: "Statement Ring", price: 699, image: "ring copy.jpeg", category: "Accessories", description: "Bold statement ring with antique finish." },
    { name: "Wool Scarf", price: 549, image: "scarf.jpeg", category: "Accessories", description: "Soft wool scarf keeping you warm and stylish." },
    { name: "Classic Belt", price: 449, image: "belt.jpeg", category: "Accessories", description: "Premium faux-leather belt with metal buckle." },
    { name: "Beaded Bracelet", price: 349, image: "bracelete.jpeg", category: "Accessories", description: "Hand-beaded bracelet with elastic fit for comfort." }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB...");

        // Ensure indexes are ready
        await Product.createIndexes();

        // Wipe old data
        await Product.deleteMany({}); 
        await User.deleteMany({});
        console.log("Old data cleared...");

        // Insert All 27 Products
        await Product.insertMany(products);
        console.log("✅ 27 Products Seeded Successfully!");

        // Create the Test User for Cart Testing
        const testUser = await User.create({
            username: "RecklessTester",
            email: "test@reckless.com",
            cart: []
        });

        console.log("\n-------------------------------------------");
        console.log("✅ TEST USER CREATED");
        console.log("User ID:", testUser._id);
        console.log("-------------------------------------------\n");
        
        process.exit();
    } catch (err) {
        console.error("❌ Seeding failed:", err);
        process.exit(1);
    }
}

seed();