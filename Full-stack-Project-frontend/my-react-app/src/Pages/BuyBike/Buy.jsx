import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import './buy.css'
import { useCartWishlist } from "../../context/CartWishlistContext"
import { useCartAnimation } from "../../hooks/useCartAnimation"

const ITEMS_PER_PAGE = 6

function BuyBike({ showFilters = true }) {
    const [buyBike, setbuyBike] = useState([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [maxPrice, setMaxPrice] = useState(500000)
    const [cartIds, setCartIds] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const { setCartCount } = useCartWishlist()
    const { flyToCart } = useCartAnimation()
    const navigate = useNavigate()
    const token = localStorage.getItem('token')

    useEffect(() => {
        axios.get('http://localhost:8700/api/buybike')
            .then((response) => setbuyBike(response.data))
            .catch((err) => console.log('Failed to fetch the data', err))

        if (token) {
            axios.get('http://localhost:8700/api/cart', {
                headers: { Authorization: `Bearer ${token}` }
            }).then(res => {
                const ids = res.data.map(i => i.product?._id).filter(Boolean)
                setCartIds(ids)
            }).catch(() => {})
        }
    }, [])

    function handleAddToCart(bike, e) {
        if (!token) { alert('Please login first'); return }

        // fire animation before API call
        const imgSrc = bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`
        flyToCart(e.currentTarget, imgSrc)

        axios.post('http://localhost:8700/api/cart',
            { productId: bike._id, productModel: 'BuyBike' },
            { headers: { Authorization: `Bearer ${token}` } }
        ).then(() => {
            setCartCount(prev => prev + 1)
            setCartIds(prev => [...prev, bike._id])
        }).catch(err => alert(err.response?.data?.message || 'Failed'))
    }

    const filtered = buyBike.filter((bike) => {
        const matchSearch = bike.name.toLowerCase().includes(search.toLowerCase()) ||
            bike.brand.toLowerCase().includes(search.toLowerCase())
        const matchCategory = category === '' || bike.category === category
        const matchPrice = bike.price <= maxPrice
        return matchSearch && matchCategory && matchPrice
    })

    // Reset to page 1 whenever filters change
    useEffect(() => {
        setCurrentPage(1)
    }, [search, category, maxPrice])

    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
    const paginated = filtered.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    )

    return (
        <>
            <div className="buybike-page">

                <div className="buybike-hero">
                    <div className="buybike-hero-overlay"></div>
                    <div className="buybike-hero-content">
                        <span>BIKE MARKETPLACE</span>
                        <h1>Find Your Perfect<strong> Ride</strong></h1>
                        <p>Explore premium bikes, compare prices, and choose the bike that's right for you.</p>
                        <div className="buybike-hero-stats">
                            <div><strong>100+</strong><small>Bikes</small></div>
                            <div><strong>20+</strong><small>Brands</small></div>
                            <div><strong>4.8★</strong><small>Rating</small></div>
                        </div>
                    </div>
                </div>

                {/* Filter Bar */}
                {showFilters && (
                    <div className="buybike-filter-bar">
                        <input
                            type="text"
                            placeholder="Search by name or brand..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="buybike-search"
                        />
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="buybike-select">
                            <option value="">All Categories</option>
                            <option value="Sports">Sports</option>
                            <option value="Cruiser">Cruiser</option>
                            <option value="Scooter">Scooter</option>
                            <option value="Commuter">Commuter</option>
                            <option value="Adventure">Adventure</option>
                            <option value="Touring">Touring</option>
                            <option value="Electric Scooter">Electric Scooter</option>
                        </select>
                        <div className="buybike-range-wrap">
                            <label className="buybike-range-label">Max Price: ₹{maxPrice.toLocaleString('en-IN')}</label>
                            <input type="range" min={50000} max={500000} step={5000} value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))} className="buybike-range" />
                        </div>
                    </div>
                )}

                {/* Cards Grid */}
                <div className="buybike-grid">
                    {paginated.map((bike) => {
                        const inCart = cartIds.includes(bike._id)
                        return (
                            <div key={bike.id || bike._id} className="buybike-card">
                                <img
                                    src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                    alt={bike.name}
                                    className="buybike-image"
                                    onError={(e) => { e.target.src = `https://placehold.co/400x200?text=${bike.name}` }}
                                />
                                <div className="buybike-body">
                                    <div className="buybike-header">
                                        <h3 className="buybike-name">{bike.name}</h3>
                                        <span className="buybike-category">{bike.category}</span>
                                    </div>
                                    <p className="buybike-brand">{bike.brand} • {bike.type}</p>

                                    <div className="buybike-specs">
                                        <span>🔧 {bike.engineCC ? `${bike.engineCC}cc` : `${bike.rangeKM} km range`}</span>
                                        <span>⛽ {bike.fuelType}</span>
                                        <span>⚙️ {bike.transmission}</span>
                                        <span>📍 {bike.location?.city}</span>
                                    </div>

                                    <div className="buybike-meta">
                                        <span>⭐ {bike.rating} ({bike.reviewsCount} reviews)</span>
                                        <span>🛣️ {bike.mileageKMPL ? `${bike.mileageKMPL} kmpl` : `${bike.rangeKM} km`}</span>
                                    </div>

                                    <div className="buybike-features-row">
                                        {bike.features?.slice(0, 3).map((f, i) => (
                                            <span key={i} className="buybike-feature-tag">{f}</span>
                                        ))}
                                    </div>

                                    <div className="buybike-badges">
                                        {bike.insuranceIncluded && <span className="buybike-badge">✅ Insurance</span>}
                                        {bike.rtoIncluded && <span className="buybike-badge">✅ RTO</span>}
                                        <span className="buybike-badge">🏭 {bike.yearOfManufacture}</span>
                                    </div>

                                    <div className="buybike-price-row">
                                        <div>
                                            <p className="buybike-price">₹{bike.price?.toLocaleString("en-IN")}</p>
                                            <p className="buybike-emi">EMI ₹{bike.emiPerMonth?.toLocaleString("en-IN")}/mo</p>
                                        </div>
                                        <p className="buybike-down">Down: ₹{bike.downPayment?.toLocaleString("en-IN")}</p>
                                    </div>

                                    <div className="buybike-card-actions">
                                        <button
                                            className="buybike-details-btn"
                                            onClick={() => navigate(`/buy-bike/${bike._id}`)}
                                        >
                                            View Details
                                        </button>
                                        {inCart ? (
                                            <button
                                                className="buybike-incart-btn"
                                                onClick={() => navigate('/cart')}
                                            >
                                                ✓ In Cart
                                            </button>
                                        ) : (
                                            <button
                                                className="buybike-btn"
                                                onClick={(e) => handleAddToCart(bike, e)}
                                            >
                                                🛒 Add to Cart
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    {filtered.length === 0 && (
                        <p className="buybike-status">No bikes found matching your filters.</p>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="pagination">
                        <button
                            onClick={() => setCurrentPage(p => p - 1)}
                            disabled={currentPage === 1}
                        >
                            ← Prev
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={currentPage === page ? 'active' : ''}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            onClick={() => setCurrentPage(p => p + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next →
                        </button>
                    </div>
                )}
            </div>
        </>
    )
}

export default BuyBike
