const userSchema = new mongoose.Schema({
    username: String,
    email: { type: String, unique: true },
    // This is the array where we will $push and $pull items
    cart: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            quantity: { type: Number, default: 1 }
        }
    ]
});

const User = mongoose.model('User', userSchema);