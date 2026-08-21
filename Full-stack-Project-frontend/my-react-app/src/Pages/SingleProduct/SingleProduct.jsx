import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import './singleProduct.css'

function RatingGauge({ rating = 0, reviews = 0 }) {
    const pct = Math.min(rating / 5, 1)
    const radius = 26
    const circumference = 2 * Math.PI * radius
    const offset = circumference * (1 - pct)

    return (
        <div className="single-gauge">
            <div className="gauge-ring">
                <svg width="64" height="64" viewBox="0 0 64 64">
                    <circle className="gauge-track" cx="32" cy="32" r={radius} />
                    <circle
                        className="gauge-progress"
                        cx="32"
                        cy="32"
                        r={radius}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                    />
                </svg>
                <div className="gauge-value">{rating}</div>
            </div>
            <div className="gauge-label">{reviews} REVIEWS</div>
        </div>
    )
}

function SingleProduct() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        axios.get(`http://localhost:8700/api/allProducts/${id}`)
            .then((res) => setProduct(res.data))
            .catch(() => setError(true))
    }, [id])

    if (error) return (
        <div className="single-loading">
            <p>Failed to load bike data.</p>
            <button onClick={() => navigate(-1)} style={{marginTop:'16px',padding:'10px 24px',background:'#4f46e5',color:'#fff',border:'none',borderRadius:'8px',cursor:'pointer'}}>Go Back</button>
        </div>
    )
    if (!product) return <div className="single-loading">LOADING BIKE DATA…</div>

    return (
        <div className="single-page">
            <div className="single-card">
                <div className="single-image-wrap">
                    <img
                        src={product.images?.[0]?.startsWith('http') ? product.images[0] : `http://localhost:8700${product.images?.[0]}`}
                        alt={product.name}
                        className="single-image"
                        onError={(e) => { e.target.src = `https://placehold.co/900x400?text=${product.name}` }}
                    />
                    <span className="single-chip">{product.category}</span>
                    <span className={`single-badge ${product.available ? 'badge-available' : 'badge-booked'}`}>
                        {product.available ? 'Available' : 'Booked'}
                    </span>
                </div>

                <div className="single-body">
                    <div className="single-header">
                        <div>
                            <h1 className="single-name">{product.name}</h1>
                            <p className="single-subtext">{product.brand} • {product.location?.area}, {product.location?.city}</p>
                        </div>
                        <RatingGauge rating={product.rating} reviews={product.reviewsCount} />
                    </div>

                    <hr className="single-divider" />

                    <p className="single-section-title">Specifications</p>
                    <div className="single-specs">
                        <div className="spec-item">
                            <p className="spec-label">Engine</p>
                            <p className="spec-value">{product.engineCC} cc</p>
                        </div>
                        <div className="spec-item">
                            <p className="spec-label">Fuel Type</p>
                            <p className="spec-value">{product.fuelType}</p>
                        </div>
                        <div className="spec-item">
                            <p className="spec-label">Transmission</p>
                            <p className="spec-value">{product.transmission}</p>
                        </div>
                        <div className="spec-item">
                            <p className="spec-label">Location</p>
                            <p className="spec-value">{product.location?.area}, {product.location?.city}</p>
                        </div>
                    </div>

                    <p className="single-section-title">Features</p>
                    <div className="single-features">
                        {product.features?.map((f, i) => (
                            <span key={i} className="feature-tag">{f}</span>
                        ))}
                    </div>

                    <p className="single-description">{product.description}</p>

                    <div className="ticket-stub" />

                    <div className="single-footer">
                        <p className="single-price">
                            ₹{product.pricePerDay}<span>/day</span>
                        </p>
                        <div className="single-actions">
                            <button className="back-btn" onClick={() => navigate(-1)}>Go Back</button>
                            <button className="single-btn" onClick={() => navigate('/rentbike')}>Book Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SingleProduct