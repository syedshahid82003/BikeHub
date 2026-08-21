const mongoose = require('mongoose')

const LocationSchema = new mongoose.Schema({
    city: { type: String, required: true },
    area: { type: String, required: true },
    latitude: { type: Number },
    longitude: { type: Number }
}, { _id: false })

const RentSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: {
        type: String,
        enum: ['Cruiser', 'Scooter', 'Sports', 'Adventure', 'Street', 'Electric Scooter', 'Commuter', 'Touring'],
        required: true
    },
    type: { type: String, enum: ['Geared', 'Automatic'], required: true },
    engineCC: { type: Number, required: true },
    fuelType: { type: String, enum: ['Petrol', 'Electric'], required: true },
    transmission: { type: String, enum: ['Manual', 'Automatic'], required: true },
    seatHeightMM: { type: Number },
    weightKG: { type: Number },

    pricePerHour: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    pricePerWeek: { type: Number, required: true },
    securityDeposit: { type: Number, required: true },
    kmLimitPerDay: { type: Number, required: true },
    extraKmCharge: { type: Number, required: true },

    // Electric-only fields
    batteryRangeKM: { type: Number },
    chargingTimeHours: { type: Number },

    images: [{ type: String, required: true }],

    location: { type: LocationSchema, required: true },

    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0 },

    available: { type: Boolean, default: true },
    availableFrom: { type: Date },
    availableTo: { type: Date },

    features: [{ type: String }],
    helmetsIncluded: { type: Number, default: 1 },
    fuelPolicy: { type: String },
    documentsRequired: [{ type: String }],
    description: { type: String }
}, { timestamps: true })

module.exports = mongoose.model('RentBike', RentSchema)