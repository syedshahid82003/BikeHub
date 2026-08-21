require('dotenv').config()
const dns = require('node:dns/promises')
dns.setServers(["1.1.1.1", "8.8.8.8"])
const mongoose = require('mongoose')
const Offer = require('./models/Offer')
const offersData = require('./OffersData.json')

async function seed() {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log('Connected to MongoDB')

    await Offer.deleteMany({})
    console.log('Cleared existing offers')

    const inserted = await Offer.insertMany(offersData)
    console.log(`Seeded ${inserted.length} offers`)

    await mongoose.disconnect()
    console.log('Done!')
}

seed().catch(err => { console.error(err); process.exit(1) })
