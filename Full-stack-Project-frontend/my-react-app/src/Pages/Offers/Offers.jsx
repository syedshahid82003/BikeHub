import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./offers.css"

function Offers() {
    const [offers, setOffers] = useState([])
    const [filter, setFilter] = useState("All")
    const [copied, setCopied] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const url = filter === "All"
            ? "http://localhost:8700/api/offers"
            : `http://localhost:8700/api/offers?category=${filter}`

        setLoading(true)
        axios.get(url)
            .then(res => setOffers(res.data))
            .catch(err => console.error("Failed to fetch offers", err))
            .finally(() => setLoading(false))
    }, [filter])

    function copyCode(code, id) {
        navigator.clipboard.writeText(code).then(() => {
            setCopied(id)
            setTimeout(() => setCopied(null), 2000)
        })
    }

    return (
        <div className="offers-page">

            {/* HERO */}
            <section className="offers-hero">
                <div className="offers-hero-content">
                    <span className="offers-hero-tag">EXCLUSIVE DEALS</span>
                    <h1>Hot Offers &amp; <span>Discounts</span></h1>
                    <p>Save big on rentals and purchases. Copy a promo code and apply it at checkout.</p>
                </div>
            </section>

            {/* FILTER TABS */}
            <div className="offers-tabs-bar">
                <div className="offers-tabs">
                    {["All", "Rent", "Buy"].map(c => (
                        <button
                            key={c}
                            className={`offers-tab ${filter === c ? "active" : ""}`}
                            onClick={() => setFilter(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
                <p className="offers-count">
                    {loading ? "Loading..." : `${offers.length} offers available`}
                </p>
            </div>

            {/* OFFER CARDS */}
            {loading ? (
                <div className="offers-loading">Loading offers...</div>
            ) : offers.length === 0 ? (
                <div className="offers-empty">No offers found.</div>
            ) : (
                <div className="offers-grid">
                    {offers.map(offer => (
                        <div
                            className="offer-card"
                            key={offer._id}
                            style={{ "--accent": offer.color, "--bg": offer.bg, "--border": offer.border }}
                        >
                            <div className="offer-card-top">
                                <div className="offer-icon-wrap" style={{ background: offer.bg, border: `1.5px solid ${offer.border}` }}>
                                    <span className="offer-icon">{offer.icon}</span>
                                </div>
                                <div className="offer-tags">
                                    <span className="offer-tag" style={{ background: offer.bg, color: offer.color, border: `1px solid ${offer.border}` }}>
                                        {offer.tag}
                                    </span>
                                    <span className="offer-category-tag">{offer.category}</span>
                                </div>
                            </div>

                            <div className="offer-discount-badge" style={{ background: offer.color }}>
                                {offer.discount}
                            </div>

                            <h3 className="offer-title">{offer.title}</h3>
                            <p className="offer-desc">{offer.desc}</p>

                            <div className="offer-expiry">⏳ Expires: {offer.expiry}</div>

                            <div className="offer-code-row">
                                <div className="offer-code-box">
                                    <span className="offer-code-label">PROMO CODE</span>
                                    <span className="offer-code">{offer.code}</span>
                                </div>
                                <button
                                    className="offer-copy-btn"
                                    style={{ background: offer.color }}
                                    onClick={() => copyCode(offer.code, offer._id)}
                                >
                                    {copied === offer._id ? "✓ Copied!" : "Copy"}
                                </button>
                            </div>

                            <button
                                className="offer-cta-btn"
                                style={{ color: offer.color, border: `1.5px solid ${offer.color}` }}
                                onClick={() => navigate(offer.category === "Buy" ? "/buybike" : "/rentbike")}
                            >
                                {offer.category === "Buy" ? "Shop Bikes →" : "Rent Now →"}
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* BOTTOM BANNER */}
            <div className="offers-banner">
                <div className="offers-banner-text">
                    <h2>Can't find what you're looking for?</h2>
                    <p>Contact our support team and we'll help you get the best deal.</p>
                </div>
                <button onClick={() => navigate("/contact")} className="offers-banner-btn">
                    Contact Us
                </button>
            </div>

        </div>
    )
}

export default Offers
