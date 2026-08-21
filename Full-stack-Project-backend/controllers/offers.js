const Offer = require('../models/Offer')

// GET all active offers
async function getOffers(req, res) {
    try {
        const { category } = req.query
        const filter = { active: true }
        if (category && category !== 'All') {
            filter.$or = [{ category }, { category: 'Both' }]
        }
        const offers = await Offer.find(filter).sort({ createdAt: -1 })
        res.json(offers)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// GET single offer
async function getOfferById(req, res) {
    try {
        const offer = await Offer.findById(req.params.id)
        if (!offer) return res.status(404).json({ message: 'Offer not found' })
        res.json(offer)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// POST create offer (admin)
async function createOffer(req, res) {
    try {
        const offer = await Offer.create(req.body)
        res.status(201).json(offer)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// PATCH update offer (admin)
async function updateOffer(req, res) {
    try {
        const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!offer) return res.status(404).json({ message: 'Offer not found' })
        res.json(offer)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// DELETE offer (admin)
async function deleteOffer(req, res) {
    try {
        await Offer.findByIdAndDelete(req.params.id)
        res.json({ message: 'Offer deleted' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports = { getOffers, getOfferById, createOffer, updateOffer, deleteOffer }
