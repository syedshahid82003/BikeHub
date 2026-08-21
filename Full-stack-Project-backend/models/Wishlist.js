const mongoose = require('mongoose')

const WishlistSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
    items: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'items.productModel' },
            productModel: { type: String, required: true, enum: ['BuyBike', 'RentBike'] },
            addedAt: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true })

module.exports = mongoose.model('Wishlist', WishlistSchema)
