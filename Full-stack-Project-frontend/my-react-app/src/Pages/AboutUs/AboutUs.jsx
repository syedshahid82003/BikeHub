import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./aboutus.css"

function AboutUs() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        axios.get("http://localhost:8700/api/aboutus")
            .then(res => setData(res.data))
            .catch(err => console.error("Failed to fetch about us", err))
            .finally(() => setLoading(false))
    }, [])

    if (loading) {
        return (
            <div className="about-loading">
                <p>Loading...</p>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="about-loading">
                <p>Failed to load content. Please try again.</p>
            </div>
        )
    }

    return (
        <div className="about-page">

            {/* HERO */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-hero-tag">OUR STORY</span>
                    <h1>{data.heroTitle} <span>Every Ride</span></h1>
                    <p>{data.heroSubtitle}</p>
                    <div className="about-hero-btns">
                        <button onClick={() => navigate("/rentbike")}>Rent a Bike</button>
                        <button onClick={() => navigate("/contact")} className="outline">Get in Touch</button>
                    </div>
                </div>
                <div className="about-hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=600"
                        alt="Team riding bikes"
                        onError={(e) => { e.target.style.display = 'none' }}
                    />
                </div>
            </section>

            {/* STATS */}
            <section className="about-stats">
                {data.stats?.map((s, i) => (
                    <div className="about-stat" key={i}>
                        <strong>{s.value}</strong>
                        <span>{s.label}</span>
                    </div>
                ))}
            </section>

            {/* STORY */}
            <section className="about-story">
                <div className="about-story-text">
                    <span className="about-section-tag">HOW IT STARTED</span>
                    <h2>{data.storyTitle}</h2>
                    {data.storyParagraphs?.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </div>
                <div className="about-story-img">
                    <img
                        src="https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=600"
                        alt="Bikes in garage"
                        onError={(e) => { e.target.style.display = 'none' }}
                    />
                </div>
            </section>

            {/* VALUES */}
            <section className="about-values-section">
                <div className="about-section-header">
                    <span className="about-section-tag">WHAT WE STAND FOR</span>
                    <h2>Our Core Values</h2>
                    <p>Six principles that guide every decision we make.</p>
                </div>
                <div className="about-values-grid">
                    {data.values?.map((v, i) => (
                        <div className="about-value-card" key={i}>
                            <span className="about-value-icon">{v.icon}</span>
                            <h3>{v.title}</h3>
                            <p>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* TEAM */}
            <section className="about-team-section">
                <div className="about-section-header">
                    <span className="about-section-tag">THE PEOPLE</span>
                    <h2>Meet the Team</h2>
                    <p>The folks who wake up every day thinking about bikes.</p>
                </div>
                <div className="about-team-grid">
                    {data.team?.map((member, i) => (
                        <div className="about-team-card" key={i}>
                            <div className="about-avatar" style={{ background: member.color }}>
                                {member.avatar}
                            </div>
                            <h3>{member.name}</h3>
                            <p>{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <h2>Ready to Hit the Road?</h2>
                <p>Thousands of riders trust BikeHub every day. Join them.</p>
                <div className="about-cta-btns">
                    <button onClick={() => navigate("/rentbike")}>Rent a Bike</button>
                    <button onClick={() => navigate("/buybike")} className="outline">Buy a Bike</button>
                </div>
            </section>

        </div>
    )
}

export default AboutUs
