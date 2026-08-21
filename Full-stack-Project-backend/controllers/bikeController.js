const BikeModel = require('../models/bikeModel.js')
const fs = require('fs')
const path = require('path')

async function handleGetAllBikes(req, res) {
    try {
        const allBikes = await BikeModel.find()
        res.json(allBikes)
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch bikes', message: err.message })
    }
}

async function handlePostBike(req, res) {
    try {
        const newBike = await BikeModel.create(req.body)

        const filePath = path.join(__dirname, '../BikesData.json')
        const allBikes = await BikeModel.find()
        fs.writeFileSync(filePath, JSON.stringify(allBikes, null, 2))

        res.status(201).json(newBike)
    } catch (err) {
        res.status(500).json({ error: 'Failed to add bike', message: err.message })
    }
}

module.exports = { handleGetAllBikes, handlePostBike }
