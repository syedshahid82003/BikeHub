const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
    city: {
        type: String,
        required: true
    },
    area: {
        type: String,
        required: true
    },
    latitude: {
        type: Number,
        required: true
    },
    longitude: {
        type: Number,
        required: true
    }
}, { _id: false });

const AllProductsSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Cruiser', 'Scooter', 'Sports', 'Adventure', 'Street', 'Electric Scooter']
    },
    type: {
        type: String,
        required: true,
        enum: ['Geared', 'Automatic']
    },
    engineCC: {
        type: Number,
        default: 0
    },
    fuelType: {
        type: String,
        required: true,
        enum: ['Petrol', 'Electric']
    },
    transmission: {
        type: String,
        required: true,
        enum: ['Manual', 'Automatic']
    },
    seatHeightMM: {
        type: Number
    },
    weightKG: {
        type: Number
    },
    pricePerHour: {
        type: Number,
        required: true
    },
    pricePerDay: {
        type: Number,
        required: true
    },
    pricePerWeek: {
        type: Number,
        required: true
    },
    securityDeposit: {
        type: Number,
        required: true
    },
    kmLimitPerDay: {
        type: Number,
        required: true
    },
    extraKmCharge: {
        type: Number,
        required: true
    },
    batteryRangeKM: {
        type: Number
    },
    chargingTimeHours: {
        type: Number
    },
    images: {
        type: [String],
        default: []
    },
    location: {
        type: LocationSchema,
        required: true
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    reviewsCount: {
        type: Number,
        default: 0
    },
    available: {
        type: Boolean,
        default: true
    },
    availableFrom: {
        type: Date
    },
    availableTo: {
        type: Date
    },
    features: {
        type: [String],
        default: []
    },
    helmetsIncluded: {
        type: Number,
        default: 1
    },
    fuelPolicy: {
        type: String
    },
    documentsRequired: {
        type: [String],
        default: []
    },
    description: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', AllProductsSchema);