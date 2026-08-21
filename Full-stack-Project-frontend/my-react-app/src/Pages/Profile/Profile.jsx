import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { useCartWishlist } from "../../context/CartWishlistContext"
import './profile.css'

function Profile() {
    const user = JSON.parse(localStorage.getItem('user'))
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { cartCount, wishlistCount, onLogout } = useCartWishlist()
    const [cartItems, setCartItems] = useState([])
    const [wishlistItems, setWishlistItems] = useState([])
    const [loadingStats, setLoadingStats] = useState(true)

    useEffect(() => {
        if (!user || !token) { navigate('/'); return }
        const headers = { Authorization: `Bearer ${token}` }
        Promise.all([
            axios.get('http://localhost:8700/api/cart', { headers }),
            axios.get('http://localhost:8700/api/wishlist', { headers })
        ]).then(([cartRes, wishRes]) => {
            setCartItems(cartRes.data)
            setWishlistItems(wishRes.data)
        }).catch(() => {}).finally(() => setLoadingStats(false))
    }, [])

    function handleLogout() {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        onLogout()
        navigate('/')
    }

    if (!user) return null

    const initials = user.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    const joinedDate = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

    return (
        <div className="profile-page">
            <div className="profile-container">

                {/* LEFT — Avatar card */}
                <div className="profile-left-card">
                    <div className="profile-avatar">{initials}</div>
                    <h2 className="profile-name">{user.name}</h2>
                    <p className="profile-email">{user.email}</p>
                    <p className="profile-joined">Member since {joinedDate}</p>

                    <div className="profile-stats">
                        <div className="profile-stat" onClick={() => navigate('/cart')} title="Go to Cart">
                            <span className="profile-stat-icon">🛒</span>
                            <strong>{loadingStats ? '…' : cartItems.length}</strong>
                            <small>Cart Items</small>
                        </div>
                        <div className="profile-stat" onClick={() => navigate('/wishlist')} title="Go to Wishlist">
                            <span className="profile-stat-icon">♡</span>
                            <strong>{loadingStats ? '…' : wishlistItems.length}</strong>
                            <small>Wishlisted</small>
                        </div>
                    </div>

                    <button className="profile-logout-btn" onClick={handleLogout}>
                        🚪 Logout
                    </button>
                </div>

                {/* RIGHT — Activity */}
                <div className="profile-right">
                    <h3 className="profile-section-title">Cart Items</h3>
                    {loadingStats ? (
                        <p className="profile-loading-text">Loading...</p>
                    ) : cartItems.length === 0 ? (
                        <div className="profile-empty-box">
                            <p>No items in cart.</p>
                            <button onClick={() => navigate('/buybike')}>Browse Bikes →</button>
                        </div>
                    ) : (
                        <div className="profile-item-list">
                            {cartItems.map(item => {
                                const bike = item.product
                                if (!bike) return null
                                return (
                                    <div key={item._id} className="profile-item-card"
                                        onClick={() => navigate(`/buy-bike/${bike._id}`)}>
                                        <img
                                            src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                            alt={bike.name}
                                            onError={(e) => { e.target.src = `https://placehold.co/80x60?text=bike` }}
                                        />
                                        <div>
                                            <p className="profile-item-name">{bike.name}</p>
                                            <p className="profile-item-sub">{bike.brand} • {bike.category}</p>
                                            <p className="profile-item-price">₹{bike.price?.toLocaleString('en-IN')}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}

                    <h3 className="profile-section-title" style={{ marginTop: '28px' }}>Wishlist</h3>
                    {loadingStats ? (
                        <p className="profile-loading-text">Loading...</p>
                    ) : wishlistItems.length === 0 ? (
                        <div className="profile-empty-box">
                            <p>No items in wishlist.</p>
                            <button onClick={() => navigate('/rentbike')}>Browse Rentals →</button>
                        </div>
                    ) : (
                        <div className="profile-item-list">
                            {wishlistItems.map(item => {
                                const bike = item.product
                                if (!bike) return null
                                const isRent = !!bike.pricePerDay
                                return (
                                    <div key={item._id} className="profile-item-card"
                                        onClick={() => navigate(isRent ? `/rent-bike/${bike._id}` : `/buy-bike/${bike._id}`)}>
                                        <img
                                            src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                            alt={bike.name}
                                            onError={(e) => { e.target.src = `https://placehold.co/80x60?text=bike` }}
                                        />
                                        <div>
                                            <p className="profile-item-name">{bike.name}</p>
                                            <p className="profile-item-sub">{bike.brand} • {bike.category}</p>
                                            <p className="profile-item-price">
                                                {isRent ? `₹${bike.pricePerDay}/day` : `₹${bike.price?.toLocaleString('en-IN')}`}
                                            </p>
                                        </div>
                                        <span className="profile-item-type-badge">{isRent ? 'Rent' : 'Buy'}</span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default Profile
