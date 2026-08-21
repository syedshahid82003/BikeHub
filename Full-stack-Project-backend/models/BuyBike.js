const mongoose = require('mongoose')

const BuySchema = new mongoose.Schema({
    'name': {
        type: String,
        required: true
    },
    'brand': {
        type: String,
        required: true
    },
    'category': {
        type: String,
        required: true
    },
    'type': {
        type: String,
        required: true
    },
    engineCC: { type: Number, required: true },
    fuelType: { type: String, required: true },
    transmission: { type: String, required: true },
    seatHeightMM: { type: Number },
    weightKG: { type: Number },
    mileageKMPL: { type: Number },      
    rangeKM: { type: Number },       
    price: { type: Number, required: true },
    emiPerMonth: { type: Number },
    downPayment: { type: Number },
    ownership: { type: String, default: 'New' },
    yearOfManufacture: { type: Number },
    kmsDriven: { type: Number, default: 0 },
    images: [{ type: String }],
    location: {
        city: { type: String },
        state: { type: String },
        showroom: { type: String }
    },
    rating: { type: Number, default: 0 },
    reviewsCount: { type: Number, default: 0 },
    available: { type: Boolean, default: true },
    colorsAvailable: [{ type: String }],
    features: [{ type: String }],
    warranty: { type: String },
    insuranceIncluded: { type: Boolean, default: false },
    rtoIncluded: { type: Boolean, default: false },
    documentsRequired: [{ type: String }],
    description: { type: String }
}, { timestamps: true })
module.exports = mongoose.model('BuyBike', BuySchema)