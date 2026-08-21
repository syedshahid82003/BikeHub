import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import "./rentbooking.css"

function RentBooking() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [bike, setBike] = useState(null)
    const [loading, setLoading] = useState(true)
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [bookingDates, setBookingDates] = useState({ from: "", to: "" })
    const [bookingDays, setBookingDays] = useState(0)
    const user = JSON.parse(localStorage.getItem('user'))

    const [form, setForm] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: "",
        licenseNo: "",
        address: "",
        message: "",
    })

    useEffect(() => {
        axios.get(`http://localhost:8700/api/rentbike/${id}`)
            .then(res => { setBike(res.data); setLoading(false) })
            .catch(() => setLoading(false))
    }, [id])

    useEffect(() => {
        if (bookingDates.from && bookingDates.to) {
            const diff = (new Date(bookingDates.to) - new Date(bookingDates.from)) / (1000 * 60 * 60 * 24)
            setBookingDays(diff > 0 ? Math.round(diff) : 0)
        }
    }, [bookingDates])

    function handleChange(e) {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (!localStorage.getItem('token')) { navigate('/login'); return }
        if (bookingDays <= 0) { alert("Please select valid start and end dates."); return }
        if (!form.phone || form.phone.length < 10) { alert("Enter a valid phone number."); return }
        setSubmitting(true)
        setTimeout(() => {
            setSubmitting(false)
            setSubmitted(true)
        }, 1200)
    }

    const rentalCost = bookingDays * (bike?.pricePerDay || 0)
    const totalPayable = rentalCost + (bike?.securityDeposit || 0)

    if (loading) return <div className="rb-loading"><div className="rb-spinner" /></div>

    if (!bike) return (
        <div className="rb-loading">
            <p>Bike not found.</p>
            <button onClick={() => navigate('/rentbike')}>Browse Rentals</button>
        </div>
    )

    return (
        <div className="rb-page">

            <button className="rb-back" onClick={() => navigate(-1)}>← Back</button>

            {submitted ? (
                <div className="rb-success-page">
                    <div className="rb-success-card">
                        <div className="rb-success-icon">🏍️</div>
                        <h2>Booking Confirmed!</h2>
                        <p>Your booking for <strong>{bike.name}</strong> has been placed. We'll contact you at <strong>{form.phone}</strong> to finalize pickup details.</p>

                        <div className="rb-success-details">
                            <div><span>Bike</span><strong>{bike.name}</strong></div>
                            <div><span>From</span><strong>{new Date(bookingDates.from).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></div>
                            <div><span>To</span><strong>{new Date(bookingDates.to).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></div>
                            <div><span>Duration</span><strong>{bookingDays} day{bookingDays > 1 ? 's' : ''}</strong></div>
                            <div><span>Rental Cost</span><strong>₹{rentalCost.toLocaleString('en-IN')}</strong></div>
                            <div><span>Security Deposit</span><strong>₹{bike.securityDeposit?.toLocaleString('en-IN')} (refundable)</strong></div>
                            <div className="rb-success-total"><span>Total Payable</span><strong>₹{totalPayable.toLocaleString('en-IN')}</strong></div>
                        </div>

                        <div className="rb-success-btns">
                            <button onClick={() => navigate('/rentbike')}>Browse More Bikes</button>
                            <button className="outline" onClick={() => navigate('/home')}>Go to Home</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="rb-layout">

                    {/* LEFT — Bike + Pricing summary */}
                    <div className="rb-summary">

                        {/* Bike card */}
                        <div className="rb-bike-card">
                            <img
                                src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                alt={bike.name}
                                onError={e => { e.target.src = `https://placehold.co/400x220?text=${bike.name}` }}
                            />
                            <div className="rb-bike-info">
                                <h3>{bike.name}</h3>
                                <p>{bike.brand} • {bike.category}</p>
                                <p className="rb-location">📍 {bike.location?.area}, {bike.location?.city}</p>
                                <div className="rb-spec-pills">
                                    <span>⚙️ {bike.engineCC ? `${bike.engineCC}cc` : 'Electric'}</span>
                                    <span>⛽ {bike.fuelType}</span>
                                    <span>🪖 {bike.helmetsIncluded} Helmet{bike.helmetsIncluded > 1 ? 's' : ''}</span>
                                </div>
                                <div className="rb-avail">
                                    <span className="rb-avail-dot avail-green" />
                                    Available for Rent
                                </div>
                            </div>
                        </div>

                        {/* Pricing breakdown */}
                        <div className="rb-pricing-card">
                            <p className="rb-card-title">Pricing</p>
                            <div className="rb-pricing-grid">
                                <div><span>Per Hour</span><strong>₹{bike.pricePerHour}</strong></div>
                                <div><span>Per Day</span><strong>₹{bike.pricePerDay}</strong></div>
                                <div><span>Per Week</span><strong>₹{bike.pricePerWeek}</strong></div>
                                <div><span>KM Limit/Day</span><strong>{bike.kmLimitPerDay} km</strong></div>
                                <div><span>Extra KM</span><strong>₹{bike.extraKmCharge}/km</strong></div>
                                <div><span>Fuel Policy</span><strong>{bike.fuelPolicy}</strong></div>
                            </div>
                        </div>

                        {/* Cost summary (live) */}
                        <div className="rb-cost-card">
                            <p className="rb-card-title">Cost Summary</p>
                            <div className="rb-cost-rows">
                                <div className="rb-cost-row">
                                    <span>{bookingDays > 0 ? `${bookingDays} day${bookingDays > 1 ? 's' : ''}` : '— days'} × ₹{bike.pricePerDay}/day</span>
                                    <span>₹{rentalCost.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="rb-cost-row">
                                    <span>Security Deposit (refundable)</span>
                                    <span>₹{bike.securityDeposit?.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="rb-cost-divider" />
                                <div className="rb-cost-row rb-cost-total">
                                    <span>Total Payable</span>
                                    <span>₹{totalPayable.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Documents required */}
                        {bike.documentsRequired?.length > 0 && (
                            <div className="rb-docs-card">
                                <p className="rb-card-title">Required Documents</p>
                                <ul className="rb-docs-list">
                                    {bike.documentsRequired.map((doc, i) => (
                                        <li key={i}>✓ {doc}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* RIGHT — Booking form */}
                    <div className="rb-form-section">
                        <h2>Book This Bike</h2>
                        <p className="rb-form-sub">Choose your dates and fill in your details to confirm the booking.</p>

                        <form className="rb-form" onSubmit={handleSubmit}>

                            {/* Dates */}
                            <div className="rb-form-row">
                                <div className="rb-field">
                                    <label>Start Date *</label>
                                    <input
                                        type="date"
                                        min={new Date().toISOString().split('T')[0]}
                                        value={bookingDates.from}
                                        onChange={e => setBookingDates(d => ({ ...d, from: e.target.value }))}
                                        required
                                    />
                                </div>
                                <div className="rb-field">
                                    <label>End Date *</label>
                                    <input
                                        type="date"
                                        min={bookingDates.from || new Date().toISOString().split('T')[0]}
                                        value={bookingDates.to}
                                        onChange={e => setBookingDates(d => ({ ...d, to: e.target.value }))}
                                        required
                                    />
                                </div>
                            </div>

                            {bookingDays > 0 && (
                                <div className="rb-duration-pill">
                                    📅 {bookingDays} day{bookingDays > 1 ? 's' : ''} — Total ₹{totalPayable.toLocaleString('en-IN')}
                                </div>
                            )}

                            {/* Personal details */}
                            <div className="rb-form-row">
                                <div className="rb-field">
                                    <label>Full Name *</label>
                                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                                </div>
                                <div className="rb-field">
                                    <label>Phone Number *</label>
                                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                                </div>
                            </div>

                            <div className="rb-field">
                                <label>Email Address *</label>
                                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
                            </div>

                            <div className="rb-field">
                                <label>Driving License Number *</label>
                                <input name="licenseNo" value={form.licenseNo} onChange={handleChange} placeholder="DL-XXXXXXXXXXXXX" required />
                            </div>

                            <div className="rb-field">
                                <label>Pickup Address</label>
                                <input name="address" value={form.address} onChange={handleChange} placeholder="Your pickup / delivery address" />
                            </div>

                            <div className="rb-field">
                                <label>Special Requests</label>
                                <textarea name="message" value={form.message} onChange={handleChange} rows={3}
                                    placeholder="Any special requirements or questions..." />
                            </div>

                            <div className="rb-terms">
                                <input type="checkbox" id="rbterms" required />
                                <label htmlFor="rbterms">I agree to the rental terms, fuel policy, and understand the security deposit is refundable upon return.</label>
                            </div>

                            <button type="submit" className="rb-submit-btn" disabled={submitting || bookingDays <= 0}>
                                {submitting ? "Confirming..." : bookingDays > 0
                                    ? `Confirm Booking — ₹${totalPayable.toLocaleString('en-IN')} →`
                                    : "Select Dates to Continue"}
                            </button>

                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RentBooking
