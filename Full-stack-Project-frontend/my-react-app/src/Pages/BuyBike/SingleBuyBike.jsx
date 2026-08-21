import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import { useCartWishlist } from "../../context/CartWishlistContext"
import './singleBuyBike.css'

function SingleBuyBike() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [bike, setBike] = useState(null)
    const [inCart, setInCart] = useState(false)
    const { setCartCount } = useCartWishlist()
    const token = localStorage.getItem('token')

    useEffect(() => {
        axios.get(`http://localhost:8700/api/buybike/${id}`)
            .then(res => setBike(res.data))
            .catch(err => console.log(err))

        if (token) {
            axios.get('http://localhost:8700/api/cart', {
                headers: { Authorization: `Bearer ${token}` }
            }).then(res => {
                const ids = res.data.map(i => i.product?._id)
                setInCart(ids.includes(id))
            }).catch(() => {})
        }
    }, [id])

    function handleAddToCart() {
        if (!token) { navigate('/login'); return }
        axios.post('http://localhost:8700/api/cart',
            { productId: bike._id, productModel: 'BuyBike' },
            { headers: { Authorization: `Bearer ${token}` } }
        ).then(() => {
            setCartCount(prev => prev + 1)
            setInCart(true)
        }).catch(err => alert(err.response?.data?.message || 'Failed'))
    }

    if (!bike) return (
        <div className="sbb-loading">
            <p>Bike not found.</p>
            <button onClick={() => navigate('/buybike')} style={{marginTop:'16px',padding:'10px 24px',background:'#4f46e5',color:'#fff',border:'none',borderRadius:'8px',cursor:'pointer'}}>Browse Bikes</button>
        </div>
    )

    return (
        <div className="sbb-page">
            <button className="sbb-back" onClick={() => navigate(-1)}>← Back</button>

            <div className="sbb-card">
                <img
                    src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                    alt={bike.name}
                    className="sbb-image"
                    onError={(e) => { e.target.src = `https://placehold.co/900x380?text=${bike.name}` }}
                />

                <div className="sbb-body">
                    <div className="sbb-header">
                        <div>
                            <h1 className="sbb-name">{bike.name}</h1>
                            <p className="sbb-sub">{bike.brand} • {bike.category} • {bike.yearOfManufacture}</p>
                        </div>
                        <span className={`sbb-badge ${bike.available ? 'badge-available' : 'badge-booked'}`}>
                            {bike.available ? 'Available' : 'Sold Out'}
                        </span>
                    </div>

                    <div className="sbb-rating">
                        <span className="star">★</span>
                        {bike.rating} ({bike.reviewsCount} reviews)
                    </div>

                    <hr className="sbb-divider" />

                    <p className="sbb-section-title">Specifications</p>
                    <div className="sbb-specs">
                        <div className="sbb-spec"><p className="spec-label">Engine</p><p className="spec-value">{bike.engineCC ? `${bike.engineCC} cc` : 'Electric'}</p></div>
                        <div className="sbb-spec"><p className="spec-label">Fuel</p><p className="spec-value">{bike.fuelType}</p></div>
                        <div className="sbb-spec"><p className="spec-label">Transmission</p><p className="spec-value">{bike.transmission}</p></div>
                        <div className="sbb-spec"><p className="spec-label">Type</p><p className="spec-value">{bike.type}</p></div>
                        <div className="sbb-spec"><p className="spec-label">Mileage</p><p className="spec-value">{bike.mileageKMPL ? `${bike.mileageKMPL} kmpl` : `${bike.rangeKM} km range`}</p></div>
                        <div className="sbb-spec"><p className="spec-label">Weight</p><p className="spec-value">{bike.weightKG} kg</p></div>
                        <div className="sbb-spec"><p className="spec-label">KMs Driven</p><p className="spec-value">{bike.kmsDriven}</p></div>
                        <div className="sbb-spec"><p className="spec-label">Ownership</p><p className="spec-value">{bike.ownership}</p></div>
                    </div>

                    <hr className="sbb-divider" />

                    <p className="sbb-section-title">Features</p>
                    <div className="sbb-features">
                        {bike.features?.map((f, i) => <span key={i} className="sbb-tag">{f}</span>)}
                    </div>

                    <div className="sbb-badges">
                        {bike.insuranceIncluded && <span className="sbb-incl">✅ Insurance Included</span>}
                        {bike.rtoIncluded && <span className="sbb-incl">✅ RTO Included</span>}
                    </div>

                    <p className="sbb-description">{bike.description}</p>
                    <p className="sbb-location">📍 {bike.location?.showroom}, {bike.location?.city}, {bike.location?.state}</p>

                    <hr className="sbb-divider" />

                    <div className="sbb-pricing">
                        <div className="sbb-price-main">
                            <p className="sbb-price">₹{bike.price?.toLocaleString('en-IN')}</p>
                            <p className="sbb-emi">EMI from ₹{bike.emiPerMonth?.toLocaleString('en-IN')}/mo</p>
                            <p className="sbb-down">Down payment: ₹{bike.downPayment?.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="sbb-colors">
                            <p className="sbb-section-title">Colors</p>
                            {bike.colorsAvailable?.map((c, i) => (
                                <span key={i} className="sbb-color-tag">{c}</span>
                            ))}
                        </div>
                    </div>

                    <div className="sbb-actions">
                        {inCart ? (
                            <button className="sbb-incart-btn" onClick={() => navigate('/cart')}>✓ View in Cart</button>
                        ) : (
                            <button className="sbb-cart-btn" onClick={handleAddToCart}>🛒 Add to Cart</button>
                        )}
                        <button className="sbb-buy-btn" onClick={() => navigate(`/buy-now/${bike._id}`)}>
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SingleBuyBike
