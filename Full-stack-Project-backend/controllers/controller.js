const Model = require('../models/model.js')
const fs = require('fs')
const path = require('path')

async function handleGetAll(req, res) {
    const allItems = await Model.find()
    res.json(allItems)
}

async function handlePostItem(req, res) {
    const PostItems = await Model.create(req.body)
    
    const filePath = path.join(__dirname, '../Menudata.json')
    const allData = await Model.find()
    fs.writeFileSync(filePath, JSON.stringify(allData, null, 2))
    
    res.json(PostItems)
}
async function handleEditItem(req,res) {
    const EditItem = await Model.findByIdAndUpdate(req.params.id,req.body,{new:true})
    const filePath = path.join(__dirname,'../Menudata.json')
    const allData = await Model.find()
    fs.writeFileSync(filePath,JSON.stringify(allData,null,2))
    res.json(EditItem)
}

module.exports = { handleGetAll, handlePostItem,handleEditItem }
