const mongoose =  require('mongoose')

async function dbConnect() {
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('MongoDb is connected successfully')
    }catch(err){
        console.log("MongoDb is not Connected",err.message)
    }
}
module.exports = dbConnect