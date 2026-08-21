const RentBike = require('../models/RentBike.js')

// GET all rent bikes
async function handleGetRentBike(req, res) {
    try {
        const bikes = await RentBike.find()
        return res.status(200).json(bikes)
    } catch (err) {
        console.error('Error fetching rent bikes:', err)
        return res.status(500).json({ error: 'Failed to fetch rent bikes' })
    }
}

// GET single rent bike by id
async function handleGetRentBikeById(req, res) {
    try {
        const bike = await RentBike.findById(req.params.id)
        if (!bike) {
            return res.status(404).json({ error: 'Bike not found' })
        }
        return res.status(200).json(bike)
    } catch (err) {
        console.error('Error fetching rent bike:', err)
        return res.status(500).json({ error: 'Failed to fetch rent bike' })
    }
}

async function handleAddRentBike(req, res) {
    try {
        const imagePath = req.file ? [`/uploads/${req.file.filename}`] : []
        const newBike = await RentBike.create({ ...req.body, images: imagePath })
        return res.status(201).json(newBike)
    } catch (err) {
        console.error('Error creating rent bike:', err)
        return res.status(500).json({ error: 'Failed to create rent bike' })
    }
}

async function handleUpdateRentBike(req, res) {
    try {
        const updateData = { ...req.body }
        if (req.file) {
            updateData.images = [`/uploads/${req.file.filename}`]
        }
        const updatedBike = await RentBike.findByIdAndUpdate(
            req.params.id, updateData, { new: true, runValidators: true }
        )
        if (!updatedBike) return res.status(404).json({ error: 'Bike not found' })
        return res.status(200).json(updatedBike)
    } catch (err) {
        console.error('Error updating rent bike:', err)
        return res.status(500).json({ error: 'Failed to update rent bike' })
    }
}

// DELETE a rent bike
async function handleDeleteRentBike(req, res) {
    try {
        const deletedBike = await RentBike.findByIdAndDelete(req.params.id)

        if (!deletedBike) {
            return res.status(404).json({ error: 'Bike not found' })
        }

        return res.status(200).json({ message: 'Bike deleted successfully', deletedBike })
    } catch (err) {
        console.error('Error deleting rent bike:', err)
        return res.status(500).json({ error: 'Failed to delete rent bike' })
    }
}

module.exports = {
    handleGetRentBike,
    handleGetRentBikeById,
    handleAddRentBike,
    handleUpdateRentBike,
    handleDeleteRentBike
}