const mongoose = require('mongoose')

const bikeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    pricePerDay: {
        type: Number,
        required: true
    },
    available: {
        type: Boolean,
        default: true
    },
    cc: {
        type: Number,
        required: true
    }
})

const BikeModel = mongoose.model('bikes', bikeSchema)
module.exports = BikeModel
