const mongoose = require('mongoose')

const statSchema = new mongoose.Schema({
    value: String,
    label: String,
})

const teamMemberSchema = new mongoose.Schema({
    name: String,
    role: String,
    avatar: String,
    color: String,
})

const valueSchema = new mongoose.Schema({
    icon: String,
    title: String,
    desc: String,
})

const aboutUsSchema = new mongoose.Schema({
    heroTitle: { type: String, default: "We're on a Mission to Make Every Ride Unforgettable" },
    heroSubtitle: { type: String, default: 'BikeHub started in 2021 with one bike and one idea.' },
    storyTitle: { type: String, default: 'From One Bike to a Full Fleet' },
    storyParagraphs: [String],
    stats: [statSchema],
    values: [valueSchema],
    team: [teamMemberSchema],
}, { timestamps: true })

module.exports = mongoose.model('AboutUs', aboutUsSchema)
