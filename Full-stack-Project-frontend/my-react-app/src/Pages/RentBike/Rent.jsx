import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./rent.css";
import { useCartWishlist } from "../../context/CartWishlistContext";

function addToWishlistAPI(bike, setWishlistCount) {
    const token = localStorage.getItem('token')
    if (!token) { alert('Please login first'); return }
    axios.post('http://localhost:8700/api/wishlist',
        { productId: bike._id, productModel: 'RentBike' },
        { headers: { Authorization: `Bearer ${token}` } }
    ).then(() => setWishlistCount(prev => prev + 1))
     .catch(err => alert(err.response?.data?.message || 'Failed'))
}

function RentBike() {
    const [rentBike, setRentBike] = useState([]);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("All");
    const [category, setCategory] = useState("All");
    const [availability, setAvailability] = useState("All");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { setWishlistCount } = useCartWishlist()

    useEffect(() => { 
        axios
            .get("http://localhost:8700/api/rentbike")
            .then((response) => {
                setRentBike(response.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log("Failed to fetch the data", err);
                setLoading(false);
            });
    }, []);

    // Get unique cities
    const locations = [
        "All",
        ...new Set(
            rentBike.map((bike) => bike.location?.city).filter(Boolean)
        ),
    ];

    // Get unique categories
    const categories = [
        "All",
        ...new Set(
            rentBike.map((bike) => bike.category).filter(Boolean)
        ),
    ];

    // Filter bikes
    const filteredBikes = rentBike.filter((bike) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            bike.name?.toLowerCase().includes(searchText) ||
            bike.brand?.toLowerCase().includes(searchText) ||
            bike.category?.toLowerCase().includes(searchText);

        const matchesLocation =
            location === "All" ||
            bike.location?.city === location;

        const matchesCategory =
            category === "All" ||
            bike.category === category;

        const matchesAvailability =
            availability === "All" ||
            (availability === "Available" && bike.available === true) ||
            (availability === "Unavailable" && bike.available === false);

        return (
            matchesSearch &&
            matchesLocation &&
            matchesCategory &&
            matchesAvailability
        );
    });

    const openBike = (bike) => {
        navigate(`/rent-bike/${bike._id}`);
    };

    if (loading) {
        return (
            <div className="loading">
                <h2>Loading bikes...</h2>
            </div>
        );
    }

    return (
        <div className="rent-bike-page">

            {/* HERO SECTION */}
            <section className="rent-hero">
                <div className="hero-content">
                    <span className="hero-small-title">
                        BIKE RENTAL
                    </span>

                    <h1>
                        Find Your Perfect
                        <span> Ride</span>
                    </h1>

                    <p>
                        Rent premium bikes and explore the city your way.
                    </p>
                </div>
            </section>

            {/* SEARCH SECTION */}
            <section className="rent-search-section">

                <div className="search-box">

                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>

                        <input
                            type="text"
                            placeholder="Search bike, brand or category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* LOCATION */}
                    <div className="filter-box">
                        <label>Location</label>

                        <select
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        >
                            {locations.map((city) => (
                                <option key={city} value={city}>
                                    {city}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* CATEGORY */}
                    <div className="filter-box">
                        <label>Category</label>

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* AVAILABILITY */}
                    <div className="filter-box">
                        <label>Availability</label>

                        <select
                            value={availability}
                            onChange={(e) =>
                                setAvailability(e.target.value)
                            }
                        >
                            <option value="All">All Bikes</option>
                            <option value="Available">Available</option>
                            <option value="Unavailable">
                                Unavailable
                            </option>
                        </select>
                    </div>

                </div>
            </section>

            {/* RESULTS */}
            <section className="bike-section">

                <div className="section-heading">
                    <div>
                        <span>EXPLORE</span>
                        <h2>Available Bikes</h2>
                    </div>

                    <p>
                        {filteredBikes.length} bikes found
                    </p>
                </div>

                {filteredBikes.length === 0 ? (
                    <div className="no-results">
                        <h2>No bikes found</h2>
                        <p>
                            Try changing your search or filters.
                        </p>
                    </div>
                ) : (
                    <div className="bike-grid">

                        {filteredBikes.map((bike) => (

                            <div
                                className="bike-card"
                                key={bike._id}
                                onClick={() => openBike(bike)}
                            >

                                {/* IMAGE */}
                                <div className="bike-image">
                                    <img
                                        src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                        alt={bike.name}
                                        onError={(e) => { e.target.src = `https://placehold.co/400x240?text=${bike.name}` }}
                                    />
                                    <span className={bike.available ? "availability available" : "availability unavailable"}>
                                        {bike.available ? "Available" : "Unavailable"}
                                    </span>
                                    <button
                                        className="wishlist-icon-btn"
                                        onClick={(e) => { e.stopPropagation(); addToWishlistAPI(bike, setWishlistCount) }}
                                        title="Add to Wishlist"
                                    >
                                        ♡
                                    </button>
                                </div>

                                {/* CARD CONTENT */}
                                <div className="rent-card-body">
                                    <div className="rent-card-header">
                                        <h3 className="rent-card-name">{bike.name}</h3>
                                        <span className="rent-card-category">{bike.category}</span>
                                    </div>
                                    <p className="rent-card-brand">{bike.brand}</p>
                                    <div className="rent-card-specs">
                                        <span>⚙️ {bike.engineCC}cc</span>
                                        <span>⛽ {bike.fuelType}</span>
                                        <span>🪑 {bike.type}</span>
                                        <span>📍 {bike.location?.city}</span>
                                    </div>
                                    <div className="rent-card-meta">
                                        <span>⭐ {bike.rating} ({bike.reviewsCount} reviews)</span>
                                        <span>🪖 {bike.helmetsIncluded} helmet{bike.helmetsIncluded > 1 ? 's' : ''}</span>
                                    </div>
                                    <div className="rent-card-features">
                                        {bike.features?.slice(0, 3).map((f, i) => (
                                            <span key={i} className="rent-feature-chip">{f}</span>
                                        ))}
                                    </div>
                                    <div className="rent-card-price-row">
                                        <p className="rent-card-price">₹{bike.pricePerDay}<span>/day</span></p>
                                        <p className="rent-card-deposit">Deposit: ₹{bike.securityDeposit}</p>
                                    </div>
                                    <button
                                        className="rent-card-btn"
                                        onClick={(e) => { e.stopPropagation(); openBike(bike) }}
                                    >
                                        View Details →
                                    </button>
                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </section>

        </div>
    );
}

export default RentBike
