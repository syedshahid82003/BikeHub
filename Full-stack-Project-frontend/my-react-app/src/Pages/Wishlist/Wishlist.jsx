import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import './wishlist.css'
import { useCartWishlist } from "../../context/CartWishlistContext"

function Wishlist() {
    const [wishlistItems, setWishlistItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const token = localStorage.getItem('token')
    const { setWishlistCount } = useCartWishlist()

    useEffect(() => {
        if (!token) { navigate('/login'); return }
        axios.get('http://localhost:8700/api/wishlist', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => { setWishlistItems(res.data); setLoading(false) })
        .catch(() => { setError("Failed to load wishlist."); setLoading(false) })
    }, [])

    function removeItem(productId) {
        axios.delete(`http://localhost:8700/api/wishlist/${productId}`, {
            headers: { Authorization: `Bearer ${token}` }
        }).then(() => {
            setWishlistItems(prev => prev.filter(i => i.product?._id !== productId))
            setWishlistCount(prev => prev - 1)
        }).catch(() => alert("Failed to remove item"))
    }

    if (loading) return <div className="wishlist-loading"><div className="wishlist-spinner" /><p>Loading wishlist...</p></div>
    if (error)   return <div className="wishlist-error"><p>{error}</p><button onClick={() => navigate('/rentbike')}>Browse Bikes</button></div>

    return (
        <div className="wishlist-page">

            <div className="wishlist-header">
                <h2 className="wishlist-title">♡ My Wishlist</h2>
                {wishlistItems.length > 0 && (
                    <span className="wishlist-count">{wishlistItems.length} item{wishlistItems.length > 1 ? 's' : ''}</span>
                )}
            </div>

            {wishlistItems.length === 0 ? (
                <div className="wishlist-empty">
                    <span>♡</span>
                    <h3>Your wishlist is empty</h3>
                    <p>Save bikes you love and come back to them anytime.</p>
                    <div className="wishlist-empty-btns">
                        <button onClick={() => navigate('/rentbike')}>Browse Rentals →</button>
                        <button className="outline" onClick={() => navigate('/buybike')}>Browse Buy →</button>
                    </div>
                </div>
            ) : (
                <div className="wishlist-grid">
                    {wishlistItems.map((item) => {
                        const bike = item.product
                        if (!bike) return null

                        // Determine if it's a rent or buy bike
                        const isRent = !!bike.pricePerDay
                        const imageUrl = bike.images?.[0]?.startsWith('http')
                            ? bike.images[0]
                            : `http://localhost:8700${bike.images?.[0]}`
                        const detailPath = isRent ? `/rent-bike/${bike._id}` : `/buy-bike/${bike._id}`
                        const priceDisplay = isRent
                            ? `₹${bike.pricePerDay?.toLocaleString('en-IN')}/day`
                            : `₹${bike.price?.toLocaleString('en-IN')}`

                        return (
                            <div key={item._id} className="wishlist-card">
                                <div className="wishlist-image-wrap">
                                    <img
                                        src={imageUrl}
                                        alt={bike.name}
                                        className="wishlist-image"
                                        onClick={() => navigate(detailPath)}
                                        onError={(e) => { e.target.src = `https://placehold.co/300x180?text=${bike.name}` }}
                                    />
                                    <span className={`wishlist-type-badge ${isRent ? 'badge-rent' : 'badge-buy'}`}>
                                        {isRent ? 'Rent' : 'Buy'}
                                    </span>
                                    <span className={`wishlist-avail ${bike.available ? 'avail-yes' : 'avail-no'}`}>
                                        {bike.available ? 'Available' : 'Unavailable'}
                                    </span>
                                </div>
                                <div className="wishlist-info">
                                    <h3 onClick={() => navigate(detailPath)}>{bike.name}</h3>
                                    <p className="wishlist-sub">{bike.brand} • {bike.category}</p>
                                    <p className="wishlist-location">📍 {bike.location?.area || bike.location?.city}, {bike.location?.city}</p>
                                    <p className="wishlist-price">{priceDisplay}</p>
                                    {isRent && bike.pricePerHour && (
                                        <p className="wishlist-hourly">₹{bike.pricePerHour}/hr</p>
                                    )}
                                    {!isRent && bike.emiPerMonth && (
                                        <p className="wishlist-hourly">EMI ₹{bike.emiPerMonth?.toLocaleString('en-IN')}/mo</p>
                                    )}
                                    <div className="wishlist-actions">
                                        <button className="wishlist-remove-btn" onClick={() => removeItem(bike._id)}>
                                            🗑 Remove
                                        </button>
                                        <button className="wishlist-view-btn" onClick={() => navigate(detailPath)}>
                                            View Details →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default Wishlist
