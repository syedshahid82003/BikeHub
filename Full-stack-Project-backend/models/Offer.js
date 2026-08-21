const mongoose = require('mongoose')

const offerSchema = new mongoose.Schema({
    tag: { type: String, required: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    code: { type: String, required: true, unique: true, uppercase: true },
    discount: { type: String, required: true },
    color: { type: String, default: '#4f46e5' },
    bg: { type: String, default: '#f0f0ff' },
    border: { type: String, default: '#c7c4f9' },
    icon: { type: String, default: '🏍️' },
    expiry: { type: String, required: true },
    category: { type: String, enum: ['Rent', 'Buy', 'Both'], default: 'Both' },
    active: { type: Boolean, default: true },
}, { timestamps: true })

module.exports = mongoose.model('Offer', offerSchema)
