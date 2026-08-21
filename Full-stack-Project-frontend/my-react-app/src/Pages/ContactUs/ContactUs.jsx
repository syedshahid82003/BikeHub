import { useEffect, useState } from "react"
import axios from "axios"
import "./contactus.css"

function ContactUs() {
    const [info, setInfo] = useState(null)
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
    const [sent, setSent] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [openFaq, setOpenFaq] = useState(null)
    const [error, setError] = useState("")

    useEffect(() => {
        axios.get("http://localhost:8700/api/contact/info")
            .then(res => setInfo(res.data))
            .catch(err => console.error("Failed to fetch contact info", err))
    }, [])

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
        setError("")
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")
        setSubmitting(true)
        try {
            await axios.post("http://localhost:8700/api/contact", form)
            setSent(true)
            setForm({ name: "", email: "", subject: "", message: "" })
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong. Please try again.")
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="contact-page">

            {/* HERO */}
            <section className="contact-hero">
                <div className="contact-hero-content">
                    <span className="contact-hero-tag">GET IN TOUCH</span>
                    <h1>We'd Love to <span>Hear</span> From You</h1>
                    <p>Have a question, feedback, or just want to say hi? Our team usually responds within a few hours.</p>
                </div>
            </section>

            {/* CONTACT INFO CARDS */}
            <div className="contact-info-row">
                <div className="contact-info-card">
                    <span className="contact-info-icon">📍</span>
                    <h3>Visit Us</h3>
                    {info ? (
                        <p>{info.address.line1}<br />{info.address.line2}<br />{info.address.line3}</p>
                    ) : <p className="contact-skeleton">Loading...</p>}
                </div>
                <div className="contact-info-card">
                    <span className="contact-info-icon">📞</span>
                    <h3>Call Us</h3>
                    {info ? (
                        <p>{info.phone[0]}<br />{info.phone[1]}<br />{info.phoneHours}</p>
                    ) : <p className="contact-skeleton">Loading...</p>}
                </div>
                <div className="contact-info-card">
                    <span className="contact-info-icon">✉️</span>
                    <h3>Email Us</h3>
                    {info ? (
                        <p>{info.emails[0]}<br />{info.emails[1]}<br />{info.emailNote}</p>
                    ) : <p className="contact-skeleton">Loading...</p>}
                </div>
                <div className="contact-info-card">
                    <span className="contact-info-icon">💬</span>
                    <h3>Live Chat</h3>
                    <p>Chat with us directly<br />on the app or website<br />Available 24/7</p>
                </div>
            </div>

            {/* FORM + SIDE */}
            <div className="contact-main">

                {/* FORM */}
                <div className="contact-form-section">
                    <h2>Send Us a Message</h2>
                    <p className="contact-form-sub">Fill in the form and we'll get back to you within 24 hours.</p>

                    {sent ? (
                        <div className="contact-success">
                            <span>✅</span>
                            <h3>Message Sent!</h3>
                            <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                            <button onClick={() => setSent(false)}>Send Another</button>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label>Full Name <span>*</span></label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="contact-field">
                                    <label>Email Address <span>*</span></label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="you@email.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="contact-field">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="How can we help?"
                                    value={form.subject}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="contact-field">
                                <label>Message <span>*</span></label>
                                <textarea
                                    name="message"
                                    rows={5}
                                    placeholder="Write your message here..."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && <p className="contact-error">{error}</p>}

                            <button
                                type="submit"
                                className="contact-submit-btn"
                                disabled={submitting}
                            >
                                {submitting ? "Sending..." : "Send Message →"}
                            </button>
                        </form>
                    )}
                </div>

                {/* SIDE */}
                <div className="contact-side">
                    <div className="contact-map">
                        <div className="contact-map-placeholder">
                            <span>📍</span>
                            <p>Koramangala, Bangalore</p>
                            <small>Google Maps integration here</small>
                        </div>
                    </div>
                    <div className="contact-social-section">
                        <h3>Follow Us</h3>
                        <div className="contact-socials">
                            <a href={info?.socials?.instagram || "#"} className="contact-social-btn instagram" aria-label="Instagram">📸 Instagram</a>
                            <a href={info?.socials?.twitter || "#"} className="contact-social-btn twitter" aria-label="Twitter">𝕏 Twitter</a>
                            <a href={info?.socials?.facebook || "#"} className="contact-social-btn facebook" aria-label="Facebook">📘 Facebook</a>
                            <a href={info?.socials?.youtube || "#"} className="contact-social-btn youtube" aria-label="YouTube">▶ YouTube</a>
                        </div>
                    </div>
                </div>

            </div>

            {/* FAQ */}
            <section className="contact-faq">
                <div className="contact-faq-header">
                    <span>FAQ</span>
                    <h2>Frequently Asked Questions</h2>
                    <p>Quick answers to things people often ask us.</p>
                </div>
                <div className="faq-list">
                    {(info?.faqs || []).map((faq, i) => (
                        <div
                            className={`faq-item ${openFaq === i ? "open" : ""}`}
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setOpenFaq(openFaq === i ? null : i) }}
                        >
                            <div className="faq-question">
                                <span>{faq.q}</span>
                                <span className="faq-chevron">{openFaq === i ? "▲" : "▼"}</span>
                            </div>
                            {openFaq === i && <div className="faq-answer">{faq.a}</div>}
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default ContactUs
