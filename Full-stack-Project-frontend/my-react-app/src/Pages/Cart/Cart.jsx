import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import './cart.css'
import { useCartWishlist } from "../../context/CartWishlistContext"

function Cart() {
    const [cartItems, setCartItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const token = localStorage.getItem('token')
    const { setCartCount } = useCartWishlist()

    useEffect(() => {
        if (!token) { navigate('/login'); return }
        axios.get('http://localhost:8700/api/cart', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => { setCartItems(res.data); setLoading(false) })
        .catch(() => { setError("Failed to load cart."); setLoading(false) })
    }, [])

    function removeItem(productId) {
        axios.delete(`http://localhost:8700/api/cart/${productId}`, {
            headers: { Authorization: `Bearer ${token}` }
        }).then(() => {
            setCartItems(prev => prev.filter(i => i.product?._id !== productId))
            setCartCount(prev => prev - 1)
        }).catch(() => alert("Failed to remove item"))
    }

    const totalPrice = cartItems.reduce((sum, item) => {
        return sum + (item.product?.price || 0)
    }, 0)

    const totalEmi = cartItems.reduce((sum, item) => {
        return sum + (item.product?.emiPerMonth || 0)
    }, 0)

    if (loading) return <div className="cart-loading"><div className="cart-spinner" /><p>Loading your cart...</p></div>
    if (error) return <div className="cart-error"><p>{error}</p><button onClick={() => navigate('/buybike')}>Browse Bikes</button></div>

    return (
        <div className="cart-page">

            <div className="cart-header">
                <h2 className="cart-title">🛒 My Cart</h2>
                {cartItems.length > 0 && (
                    <span className="cart-count">{cartItems.length} item{cartItems.length > 1 ? 's' : ''}</span>
                )}
            </div>

            {cartItems.length === 0 ? (
                <div className="cart-empty">
                    <span>🛒</span>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added any bikes yet.</p>
                    <button onClick={() => navigate('/buybike')}>Browse Bikes →</button>
                </div>
            ) : (
                <div className="cart-layout">

                    {/* ITEMS */}
                    <div className="cart-items">
                        {cartItems.map((item) => {
                            const bike = item.product
                            if (!bike) return null
                            return (
                                <div key={item._id} className="cart-card">
                                    <img
                                        src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                        alt={bike.name}
                                        className="cart-image"
                                        onClick={() => navigate(`/buy-bike/${bike._id}`)}
                                        onError={(e) => { e.target.src = `https://placehold.co/300x180?text=${bike.name}` }}
                                    />
                                    <div className="cart-info">
                                        <div className="cart-info-top">
                                            <div>
                                                <h3 onClick={() => navigate(`/buy-bike/${bike._id}`)}>{bike.name}</h3>
                                                <p className="cart-sub">{bike.brand} • {bike.category} • {bike.yearOfManufacture}</p>
                                                <p className="cart-location">📍 {bike.location?.city}</p>
                                            </div>
                                            <span className={`cart-badge ${bike.available ? 'badge-avail' : 'badge-sold'}`}>
                                                {bike.available ? 'Available' : 'Sold Out'}
                                            </span>
                                        </div>
                                        <div className="cart-pricing">
                                            <p className="cart-price">₹{bike.price?.toLocaleString('en-IN')}</p>
                                            {bike.emiPerMonth && (
                                                <p className="cart-emi">EMI ₹{bike.emiPerMonth?.toLocaleString('en-IN')}/mo</p>
                                            )}
                                        </div>
                                        <div className="cart-actions">
                                            <button className="cart-remove-btn" onClick={() => removeItem(bike._id)}>
                                                🗑 Remove
                                            </button>
                                            <button
                                                className="cart-view-btn"
                                                onClick={() => navigate(`/buy-bike/${bike._id}`)}
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* ORDER SUMMARY */}
                    <div className="cart-summary">
                        <h3 className="cart-summary-title">Order Summary</h3>

                        <div className="cart-summary-rows">
                            {cartItems.map(item => {
                                const bike = item.product
                                if (!bike) return null
                                return (
                                    <div className="summary-row" key={item._id}>
                                        <span>{bike.name}</span>
                                        <span>₹{bike.price?.toLocaleString('en-IN')}</span>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="cart-summary-divider" />

                        <div className="summary-row summary-total">
                            <span>Total</span>
                            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                        </div>

                        {totalEmi > 0 && (
                            <div className="summary-row summary-emi">
                                <span>Total EMI/mo</span>
                                <span>₹{totalEmi.toLocaleString('en-IN')}</span>
                            </div>
                        )}

                        <button
                            className="cart-checkout-btn"
                            onClick={() => alert(`Proceeding to checkout for ₹${totalPrice.toLocaleString('en-IN')}\n\nPayment integration coming soon!`)}
                        >
                            Proceed to Checkout →
                        </button>

                        <button
                            className="cart-continue-btn"
                            onClick={() => navigate('/buybike')}
                        >
                            + Add More Bikes
                        </button>
                    </div>

                </div>
            )}
        </div>
    )
}

export default Cart
