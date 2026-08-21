import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./singleRent.css";

function BikeDetails() {

    const { id } = useParams();
    const [bike, setBike] = useState(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8700/api/rentbike/${id}`)
            .then((response) => { setBike(response.data); setLoading(false); })
            .catch((err) => { console.log("Failed to fetch bike", err); setLoading(false); });
    }, [id]);

    if (loading) return <div className="loading"><h2>Loading bike...</h2></div>
    if (!bike)   return <div className="not-found"><h2>Bike not found</h2><button onClick={() => navigate(-1)}>Back to Bikes</button></div>

    return (

        <div className="bike-details-page">

            {/* BACK BUTTON */}

            <div className="details-container">

                <button
                    className="back-button"
                    onClick={() => navigate("/rentbike")}
                >
                    ← Back to Bikes
                </button>


                {/* MAIN PRODUCT */}

                <div className="product-main">

                    {/* IMAGE SECTION */}

                    <div className="product-gallery">

                        <div className="main-image">

                            <img
                                src={bike.images?.[selectedImage]?.startsWith('http') ? bike.images[selectedImage] : `http://localhost:8700${bike.images?.[selectedImage]}`}
                                alt={bike.name}
                                onError={(e) => { e.target.src = `https://placehold.co/800x400?text=${bike.name}` }}
                            />

                        </div>

                        <div className="thumbnail-container">

                            {bike.images?.map((image, index) => (

                                <div
                                    className={
                                        selectedImage === index
                                            ? "thumbnail active"
                                            : "thumbnail"
                                    }
                                    key={index}
                                    onClick={() =>
                                        setSelectedImage(index)
                                    }
                                >

                                    <img
                                        src={image?.startsWith('http') ? image : `http://localhost:8700${image}`}
                                        alt={`${bike.name}-${index}`}
                                        onError={(e) => { e.target.src = `https://placehold.co/100x70?text=img` }}
                                    />

                                </div>

                            ))}

                        </div>

                    </div>


                    {/* PRODUCT INFORMATION */}

                    <div className="product-info">

                        <span className="product-brand">
                            {bike.brand}
                        </span>

                        <h1>{bike.name}</h1>

                        <div className="product-rating">

                            ⭐ {bike.rating}

                            <span>
                                {bike.reviewsCount} Reviews
                            </span>

                        </div>

                        <div
                            className={
                                bike.available
                                    ? "detail-availability available-text"
                                    : "detail-availability unavailable-text"
                            }
                        >
                            ●{" "}
                            {bike.available
                                ? "Available for Rent"
                                : "Currently Unavailable"}
                        </div>

                        <p className="description">
                            {bike.description}
                        </p>


                        {/* LOCATION */}

                        <div className="location-detail">

                            <strong>📍 Pickup Location</strong>

                            <p>
                                {bike.location?.area},{" "}
                                {bike.location?.city}
                            </p>

                        </div>


                        {/* PRICING */}

                        <div className="pricing">

                            <div>
                                <span>Per Hour</span>
                                <strong>
                                    ₹{bike.pricePerHour}
                                </strong>
                            </div>

                            <div>
                                <span>Per Day</span>
                                <strong>
                                    ₹{bike.pricePerDay}
                                </strong>
                            </div>

                            <div>
                                <span>Per Week</span>
                                <strong>
                                    ₹{bike.pricePerWeek}
                                </strong>
                            </div>

                        </div>


                        <button
                            className="rent-button"
                            disabled={!bike.available}
                            onClick={() => bike.available && navigate(`/rent-booking/${bike._id}`)}
                        >
                            {bike.available ? "🏍️ Rent This Bike" : "Currently Unavailable"}
                        </button>

                    </div>

                </div>


                {/* SPECIFICATIONS */}

                <section className="specifications">

                    <h2>Bike Specifications</h2>

                    <div className="spec-grid">

                        <div>
                            <span>Engine</span>
                            <strong>
                                {bike.engineCC === 0
                                    ? "Electric"
                                    : `${bike.engineCC} CC`}
                            </strong>
                        </div>

                        <div>
                            <span>Type</span>
                            <strong>{bike.type}</strong>
                        </div>

                        <div>
                            <span>Fuel</span>
                            <strong>{bike.fuelType}</strong>
                        </div>

                        <div>
                            <span>Transmission</span>
                            <strong>{bike.transmission}</strong>
                        </div>

                        <div>
                            <span>Seat Height</span>
                            <strong>
                                {bike.seatHeightMM} mm
                            </strong>
                        </div>

                        <div>
                            <span>Weight</span>
                            <strong>
                                {bike.weightKG} kg
                            </strong>
                        </div>

                        <div>
                            <span>Daily KM Limit</span>
                            <strong>
                                {bike.kmLimitPerDay} KM
                            </strong>
                        </div>

                        <div>
                            <span>Extra KM Charge</span>
                            <strong>
                                ₹{bike.extraKmCharge}/KM
                            </strong>
                        </div>

                    </div>

                </section>


                {/* FEATURES */}

                <section className="features-section">

                    <h2>Features</h2>

                    <div className="features-list">

                        {bike.features?.map((feature, index) => (

                            <div
                                className="feature"
                                key={index}
                            >
                                ✓ {feature}
                            </div>

                        ))}

                    </div>

                </section>


                {/* RENTAL INFORMATION */}

                <section className="rental-info">

                    <h2>Rental Information</h2>

                    <div className="rental-grid">

                        <div>
                            <span>Security Deposit</span>

                            <strong>
                                ₹{bike.securityDeposit}
                            </strong>
                        </div>

                        <div>
                            <span>Helmets Included</span>

                            <strong>
                                {bike.helmetsIncluded}
                            </strong>
                        </div>

                        <div>
                            <span>Fuel Policy</span>

                            <strong>
                                {bike.fuelPolicy}
                            </strong>
                        </div>

                    </div>


                    <h3>Required Documents</h3>

                    <ul>

                        {bike.documentsRequired?.map(
                            (document, index) => (
                                <li key={index}>
                                    ✓ {document}
                                </li>
                            )
                        )}

                    </ul>

                </section>

            </div>

        </div>
    );
}

export default BikeDetails;