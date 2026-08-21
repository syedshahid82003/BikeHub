const mongoose = require('mongoose')

const detailSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    menu:{
        type: [String],
        default: []
    }
})

const Model = mongoose.model('details', detailSchema)
module.exports = Model
