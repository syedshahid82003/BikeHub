import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./home.css";

function Home() {
    const navigate = useNavigate();
    const [popularBikes, setPopularBikes] = useState([])
    const scrollRef = useRef(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)

    const [searchLocation, setSearchLocation] = useState('')
    const [searchCategory, setSearchCategory] = useState('')
    const [searchText, setSearchText] = useState('')

    useEffect(() => {
        axios.get('http://localhost:8700/api/allProducts')
            .then(res => setPopularBikes(res.data.slice(0, 9)))
            .catch(() => {})
    }, [])

    const cities = ['All', ...new Set(popularBikes.map(b => b.location?.city).filter(Boolean))]
    const categories = ['All', ...new Set(popularBikes.map(b => b.category).filter(Boolean))]

    const filteredBikes = popularBikes.filter(bike => {
        const matchCity = !searchLocation || searchLocation === 'All' || bike.location?.city === searchLocation
        const matchCat = !searchCategory || searchCategory === 'All' || bike.category === searchCategory
        const matchText = !searchText || bike.name?.toLowerCase().includes(searchText.toLowerCase()) || bike.brand?.toLowerCase().includes(searchText.toLowerCase())
        return matchCity && matchCat && matchText
    })

    useEffect(() => {
        updateScrollState()
        window.addEventListener('resize', updateScrollState)
        return () => window.removeEventListener('resize', updateScrollState)
    }, [filteredBikes.length])

    function updateScrollState() {
        const el = scrollRef.current
        if (!el) return
        setCanScrollLeft(el.scrollLeft > 2)
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
    }

    function scroll(direction) {
        const el = scrollRef.current
        if (!el) return
        el.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' })
    }

    return (
        <div className="home">

            {/* ================= HERO SECTION ================= */}
            <section className="hero">

                <div className="hero-overlay"></div>

                <div className="hero-content">

                    <p className="hero-small-title">RIDE YOUR WAY</p>

                    <h1>
                        RENT OR BUY
                        <br />
                        <span>YOUR DREAM BIKE</span>
                    </h1>

                    <p className="hero-description">
                        Choose from a wide range of bikes and enjoy
                        the perfect ride for every journey.
                    </p>

                    <div className="hero-buttons">
                        <button
                            className="rent-btn"
                            onClick={() => navigate("/rentbike")}
                        >
                            🏍 Rent a Bike
                        </button>

                        <button
                            className="buy-btn"
                            onClick={() => navigate("/buybike")}
                        >
                            🛒 Buy a Bike
                        </button>
                    </div>

                </div>
            </section>

            {/* Search Box OUTSIDE hero */}
            <div className="home-search-box">

                <div className="search-item">
                    <span>📍</span>
                    <div>
                        <small>Location</small>
                        <select
                            value={searchLocation}
                            onChange={(e) => setSearchLocation(e.target.value)}
                        >
                            {cities.map(city => <option key={city} value={city}>{city}</option>)}
                        </select>
                    </div>
                </div>

                <div className="search-item">
                    <span>🏍</span>
                    <div>
                        <small>Category</small>
                        <select
                            value={searchCategory}
                            onChange={(e) => setSearchCategory(e.target.value)}
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                </div>

                <div className="search-item search-input">
                    <span>🔍</span>
                    <div>
                        <small>Search Bike</small>
                        <input
                            type="text"
                            placeholder="Search by name or brand..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </div>
                </div>

                <button className="search-button" onClick={() => {
                    if (filteredBikes.length > 0) {
                        navigate(`/product/${filteredBikes[0]._id}`)
                    } else {
                        navigate('/rentbike')
                    }
                }}>
                    🔍
                </button>

            </div>


            {/* ================= POPULAR BIKES ================= */}
            <section className="popular-section">

                <div className="section-heading">
                    <h2>POPULAR BIKES</h2>
                    <span></span>
                    <button onClick={() => navigate("/rentbike")}>
                        View All →
                    </button>
                </div>

                <div className="carousel-wrapper">
                    <button
                        className="carousel-btn carousel-btn--left"
                        onClick={() => scroll(-1)}
                        disabled={!canScrollLeft}
                    >‹</button>

                    <div
                        className="carousel-track-outer"
                        ref={scrollRef}
                        onScroll={updateScrollState}
                    >
                        <div className="popular-bikes">
                            {filteredBikes.map((bike) => (
                                <BikeCard
                                    key={bike._id}
                                    image={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                    name={bike.name}
                                    type={bike.category}
                                    price={`₹${bike.pricePerDay}`}
                                    rating={bike.rating}
                                    location={`${bike.location?.area}, ${bike.location?.city}`}
                                    available={bike.available}
                                    onClick={() => navigate(`/product/${bike._id}`)}
                                />
                            ))}
                        </div>
                    </div>

                    <button
                        className="carousel-btn carousel-btn--right"
                        onClick={() => scroll(1)}
                        disabled={!canScrollRight}
                    >›</button>
                </div>

            </section>


            {/* ================= RENT / BUY ================= */}
            <section className="rent-buy-section">

                <div className="rent-card">
                    <div className="card-content">
                        <p>BIKE RENTAL</p>
                        <h2>RENT A BIKE</h2>
                        <span></span>
                        <p className="card-description">
                            Perfect for short trips, daily commutes
                            and weekend getaways. Affordable hourly,
                            daily and weekly rentals.
                        </p>
                        <button onClick={() => navigate("/rentbike")}>
                            Explore Rentals →
                        </button>
                    </div>
                </div>

                <div className="buy-card">
                    <div className="card-content">
                        <p>BIKE SALES</p>
                        <h2>BUY A BIKE</h2>
                        <span></span>
                        <p className="card-description">
                            Find your dream bike from the best brands
                            at the best prices.
                        </p>
                        <button onClick={() => navigate("/buybike")}>
                            Explore Bikes →
                        </button>
                    </div>
                </div>

            </section>


            {/* ================= WHY CHOOSE US ================= */}
            <section className="why-section">

                <div className="section-title">
                    <h2>WHY CHOOSE BIKEHUB?</h2>
                    <span></span>
                </div>

                <div className="why-container">
                    <Feature icon="₹" title="Affordable Prices" description="Best prices for rentals and bikes in the market." />
                    <Feature icon="✓" title="Verified Bikes" description="All bikes are verified, serviced and insured." />
                    <Feature icon="⚡" title="Easy Booking" description="Quick and simple booking in just a few clicks." />
                    <Feature icon="☎" title="24/7 Support" description="We are here to help you anytime, anywhere." />
                </div>

            </section>


            {/* ================= HOW IT WORKS ================= */}
            <section className="how-section">

                <div className="section-title">
                    <h2>HOW IT WORKS?</h2>
                    <span></span>
                </div>

                <div className="steps">
                    <Step number="1" icon="🏍" title="Choose Bike" description="Select your favorite bike from our wide range." />
                    <div className="step-line"></div>
                    <Step number="2" icon="💳" title="Book & Pay" description="Choose your duration and make the payment." />
                    <div className="step-line"></div>
                    <Step number="3" icon="🪖" title="Ride & Enjoy" description="Pick up the bike and enjoy your ride." />
                </div>

            </section>


            {/* ================= REVIEWS ================= */}
            <section className="reviews-section">

                <div className="section-title">
                    <h2>WHAT OUR CUSTOMERS SAY</h2>
                    <span></span>
                </div>

                <div className="reviews">
                    <Review text="Great experience! The bike was in excellent condition and the booking process was so easy." name="Arun Kumar" />
                    <Review text="I rent bikes every weekend from BikeHub. Best service and very affordable prices!" name="Sneha Reddy" />
                    <Review text="Bought my dream bike from BikeHub. Smooth process and excellent support." name="Rahul Verma" />
                </div>

            </section>


            {/* ================= CTA ================= */}
            <section className="cta">

                <div>
                    <h2>READY FOR YOUR NEXT RIDE?</h2>
                    <p>Rent or buy your dream bike today!</p>
                </div>

                <button onClick={() => navigate("/rentbike")}>
                    Get Started →
                </button>

            </section>

        </div>
    );
}

/* ================= BIKE CARD ================= */

function BikeCard({ image, name, type, price, rating, location, available, onClick }) {
    return (
        <div className="bike-card" onClick={onClick}>
            <div className="bike-image">
                <img src={image} alt={name} onError={(e) => { e.target.src = `https://placehold.co/300x200?text=${name}` }} />
                <span className={`bike-availability ${available ? 'avail-yes' : 'avail-no'}`}>
                    {available ? 'Available' : 'Booked'}
                </span>
            </div>

            <div className="bike-info">
                <p className="bike-type">{type}</p>
                <h3>{name}</h3>
                {location && <p className="bike-loc">📍 {location}</p>}
                <div className="bike-price">
                    <strong>{price}</strong>
                    <span>/day</span>
                    <span className="rating">★ {rating}</span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); onClick && onClick() }}>
                    View Details
                </button>
            </div>
        </div>
    );
}

function Feature({ icon, title, description }) {
    return (
        <div className="feature">
            <div className="feature-icon">{icon}</div>
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
}

function Step({ number, icon, title, description }) {
    return (
        <div className="step">
            <div className="step-icon">{icon}</div>
            <div className="step-number">{number}</div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

function Review({ text, name }) {
    return (
        <div className="review">
            <div className="quote">"</div>
            <p>{text}</p>
            <div className="review-user">
                <div className="user-avatar">{name.charAt(0)}</div>
                <div>
                    <h4>{name}</h4>
                    <div className="stars">★ ★ ★ ★ ★</div>
                </div>
            </div>
        </div>
    );
}

export default Home;