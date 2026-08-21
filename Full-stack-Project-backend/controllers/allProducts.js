const AllProducts = require('../models/AllProduct.js')

async function handleGetAllProducts(req, res) {
    try {
        const allProducts = await AllProducts.find()
        res.json(allProducts)
    } catch(err) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to get the AllProducts Data',
            error: err.message
        })
    }
}

async function handleGetProductById(req, res) {
    try {
        const product = await AllProducts.findById(req.params.id)
        res.json(product)
    } catch(err) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to get the Product',
            error: err.message
        })
    }
}

async function handlePostAllProducts(req, res) {
    try {
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null
        const newProduct = await AllProducts.create({ ...req.body, images: [imagePath] })
        res.json(newProduct)
    } catch(err) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to create a NewProduct',
            error: err.message
        })
    }
}

async function handleEditAllProducts(req, res) {
    try {
        const updateData = { ...req.body }
        if (req.file) {
            updateData.images = [`/uploads/${req.file.filename}`]
        }
        const EditAllProduct = await AllProducts.findByIdAndUpdate(req.params.id, updateData, { new: true })
        res.json(EditAllProduct)
    } catch(err) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to edit a Product',
            error: err.message
        })
    }
}

async function handleDeleteAllProducts(req, res) {
    try {
        const DeleteProduct = await AllProducts.findByIdAndDelete(req.params.id)
        res.json(DeleteProduct)
    } catch(err) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to delete the Product',
            error: err.message
        })
    }
}

module.exports = { handleGetAllProducts, handleGetProductById, handlePostAllProducts, handleEditAllProducts, handleDeleteAllProducts }
