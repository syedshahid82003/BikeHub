const BuyBike = require('../models/BuyBike.js')

async function handleGetBuyBike(req,res) {
    try{
        const buyData = await BuyBike.find()
        res.json(buyData)
    }catch(err){
        res.status(500).json({
            status:'error',
            message:'Failed to get BuyBikeData',
            error:err.message
        })
    }
}

async function handleGetBuyBikeById(req, res) {
    try {
        const bike = await BuyBike.findById(req.params.id)
        if (!bike) return res.status(404).json({ message: 'Bike not found' })
        res.json(bike)
    } catch(err) {
        res.status(500).json({ status: 'error', message: 'Failed to get bike', error: err.message })
    }
}

async function handlePostBuyBike(req,res){
    try{
        const imagePath = req.file ? `/uploads/${req.file.filename}`:null

        const newPostData = await BuyBike.create({...req.body,images:[imagePath]})
        res.json(newPostData)
    }catch(err){
        res.status(500).json({
            status:'error',
            message:'Failed to Post Data',
            error:err.message
        })
    }
}

async function handleEditBuyBike(req,res){
    try{
        const updateData ={...req.body }
        if(req.file){
            updateData.images=[`/uploads/${req.file.filename}`]
        }
        const EditData = await BuyBike.findByIdAndUpdate(req.params.id,updateData,{new:true})
        res.json(EditData)
    }catch(err){
        res.status(500).json({
            status:'error',
            message:'Failed to Edit Data',
            error:err.message 
        })
    }
}

async function handleDeleteBuyBike(req,res) {
    try{
        const DeleteData = await BuyBike.findByIdAndDelete(req.params.id)
        res.json(DeleteData)
    }catch(err){
      res.status(500).json({
            status:'error',
            message:'Failed to Edit Data',
            error:err.message
    })
}
}

module.exports = {handleGetBuyBike,handleGetBuyBikeById,handlePostBuyBike,handleEditBuyBike,handleDeleteBuyBike}
