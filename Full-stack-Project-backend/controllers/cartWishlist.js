const Cart = require('../models/Cart')
const Wishlist = require('../models/Wishlist')
const jwt = require('jsonwebtoken')

// Helper to get userId from token
function getUserId(req) {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return null
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        return decoded.id
    } catch {
        return null
    }
}

// ── CART ──────────────────────────────────────────

async function getCart(req, res) {
    try {
        const userId = getUserId(req)
        if (!userId) return res.status(401).json({ message: 'Unauthorized' })

        const cart = await Cart.findOne({ user: userId }).populate('items.product')
        res.json(cart?.items || [])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

async function addToCart(req, res) {
    try {
        const userId = getUserId(req)
        if (!userId) return res.status(401).json({ message: 'Unauthorized' })

        const { productId, productModel } = req.body

        let cart = await Cart.findOne({ user: userId })
        if (!cart) cart = new Cart({ user: userId, items: [] })

        const exists = cart.items.find(i => i.product.toString() === productId)
        if (exists) return res.status(400).json({ message: 'Already in cart' })

        cart.items.push({ product: productId, productModel })
        await cart.save()

        res.json({ message: 'Added to cart' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

async function removeFromCart(req, res) {
    try {
        const userId = getUserId(req)
        if (!userId) return res.status(401).json({ message: 'Unauthorized' })

        const cart = await Cart.findOne({ user: userId })
        if (!cart) return res.status(404).json({ message: 'Cart not found' })

        cart.items = cart.items.filter(i => i.product.toString() !== req.params.productId)
        await cart.save()

        res.json({ message: 'Removed from cart' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// ── WISHLIST ──────────────────────────────────────

async function getWishlist(req, res) {
    try {
        const userId = getUserId(req)
        if (!userId) return res.status(401).json({ message: 'Unauthorized' })

        const wishlist = await Wishlist.findOne({ user: userId }).populate('items.product')
        res.json(wishlist?.items || [])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

async function addToWishlist(req, res) {
    try {
        const userId = getUserId(req)
        if (!userId) return res.status(401).json({ message: 'Unauthorized' })

        const { productId, productModel } = req.body

        let wishlist = await Wishlist.findOne({ user: userId })
        if (!wishlist) wishlist = new Wishlist({ user: userId, items: [] })

        const exists = wishlist.items.find(i => i.product.toString() === productId)
        if (exists) return res.status(400).json({ message: 'Already in wishlist' })

        wishlist.items.push({ product: productId, productModel })
        await wishlist.save()

        res.json({ message: 'Added to wishlist' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

async function removeFromWishlist(req, res) {
    try {
        const userId = getUserId(req)
        if (!userId) return res.status(401).json({ message: 'Unauthorized' })

        const wishlist = await Wishlist.findOne({ user: userId })
        if (!wishlist) return res.status(404).json({ message: 'Wishlist not found' })

        wishlist.items = wishlist.items.filter(i => i.product.toString() !== req.params.productId)
        await wishlist.save()

        res.json({ message: 'Removed from wishlist' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports = { getCart, addToCart, removeFromCart, getWishlist, addToWishlist, removeFromWishlist }
