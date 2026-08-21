const ContactMessage = require('../models/ContactMessage')

const CONTACT_INFO = {
    address: { line1: "BikeHub HQ, 4th Floor", line2: "Koramangala, Bangalore", line3: "Karnataka 560034" },
    phone: ["+91 98765 43210", "+91 98765 43211"],
    phoneHours: "Mon–Sat, 9am–7pm",
    emails: ["support@bikehub.in", "partnerships@bikehub.in"],
    emailNote: "We reply within 2 hours",
    socials: {
        instagram: "#",
        twitter: "#",
        facebook: "#",
        youtube: "#",
    },
    faqs: [
        {
            q: "How do I rent a bike?",
            a: "Browse our Rent a Bike page, pick your bike, choose dates, and confirm. It takes under 2 minutes."
        },
        {
            q: "Is there a security deposit?",
            a: "Yes, a refundable deposit is collected at pickup. It's returned in full once the bike is returned in good condition."
        },
        {
            q: "Can I cancel a booking?",
            a: "Free cancellations up to 24 hours before your rental start time. After that, a small fee applies."
        },
        {
            q: "Do you offer home delivery?",
            a: "We offer delivery in select cities. Check the bike listing for delivery availability in your area."
        },
        {
            q: "How do I buy a bike?",
            a: "Go to Buy a Bike, browse listings, and click View Details on any bike. Our team will follow up within 24 hours."
        },
    ]
}

// GET contact page static info (address, faqs, etc.)
async function getContactInfo(req, res) {
    try {
        res.json(CONTACT_INFO)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// POST submit contact form
async function submitContactForm(req, res) {
    try {
        const { name, email, subject, message } = req.body
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Name, email and message are required.' })
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Please provide a valid email address.' })
        }
        const saved = await ContactMessage.create({ name, email, subject, message })
        res.status(201).json({ message: 'Message received! We will get back to you within 24 hours.', id: saved._id })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// GET all messages (admin)
async function getMessages(req, res) {
    try {
        const messages = await ContactMessage.find().sort({ createdAt: -1 })
        res.json(messages)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// PATCH mark message as read (admin)
async function markAsRead(req, res) {
    try {
        const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { read: true }, { new: true })
        if (!msg) return res.status(404).json({ message: 'Message not found' })
        res.json(msg)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports = { getContactInfo, submitContactForm, getMessages, markAsRead }
