const AboutUs = require('../models/AboutUs')

const DEFAULT_DATA = {
    heroTitle: "We're on a Mission to Make Every Ride Unforgettable",
    heroSubtitle: "BikeHub started in 2021 with one bike and one idea — that renting or buying a bike should be as simple as ordering a coffee.",
    storyTitle: "From One Bike to a Full Fleet",
    storyParagraphs: [
        "It started in a small garage in Bangalore. Our founder Arjun had one Royal Enfield and a lot of frustrated friends who couldn't find a decent rental bike without jumping through hoops.",
        "So he built BikeHub — a platform where quality, transparency, and speed come standard. Today we operate across 15+ cities with a fleet of 200+ bikes covering everything from daily commuters to premium sports machines.",
        "We believe the best journeys start with the right bike. And finding that bike should never be the hard part."
    ],
    stats: [
        { value: "5000+", label: "Happy Riders" },
        { value: "200+",  label: "Bikes Available" },
        { value: "15+",   label: "Cities" },
        { value: "4.8★",  label: "Average Rating" },
    ],
    values: [
        { icon: "🛡️", title: "Safety First",      desc: "Every bike is serviced, inspected, and road-tested before it reaches you." },
        { icon: "💰", title: "Honest Pricing",    desc: "No hidden fees, no surprise charges. What you see is exactly what you pay." },
        { icon: "⚡", title: "Fast & Easy",       desc: "Book in under 2 minutes. We handle the paperwork so you can focus on the ride." },
        { icon: "🌍", title: "Eco Commitment",    desc: "We actively promote electric bikes and offset carbon from every rental." },
        { icon: "🎧", title: "24/7 Support",      desc: "Our team is always on call — whether you're stuck at midnight or need advice at dawn." },
        { icon: "🤝", title: "Community Driven",  desc: "Built by riders, for riders. Your feedback shapes every feature we ship." },
    ],
    team: [
        { name: "Arjun Mehta",   role: "CEO & Founder",         avatar: "AM", color: "#4f46e5" },
        { name: "Priya Sharma",  role: "Head of Operations",    avatar: "PS", color: "#0891b2" },
        { name: "Rahul Verma",   role: "Lead Engineer",         avatar: "RV", color: "#16a34a" },
        { name: "Sneha Kapoor",  role: "Customer Experience",   avatar: "SK", color: "#d97706" },
    ],
}

// GET about us content (auto-seeds if empty)
async function getAboutUs(req, res) {
    try {
        let doc = await AboutUs.findOne()
        if (!doc) {
            doc = await AboutUs.create(DEFAULT_DATA)
        }
        res.json(doc)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// PATCH update about us (admin)
async function updateAboutUs(req, res) {
    try {
        let doc = await AboutUs.findOne()
        if (!doc) {
            doc = await AboutUs.create({ ...DEFAULT_DATA, ...req.body })
        } else {
            Object.assign(doc, req.body)
            await doc.save()
        }
        res.json(doc)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports = { getAboutUs, updateAboutUs }
