import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import "./buynow.css"

function BuyNow() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [bike, setBike] = useState(null)
    const [loading, setLoading] = useState(true)
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [selectedColor, setSelectedColor] = useState("")
    const [paymentType, setPaymentType] = useState("full") // full | emi
    const user = JSON.parse(localStorage.getItem('user'))

    const [form, setForm] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
        message: "",
    })

    useEffect(() => {
        axios.get(`http://localhost:8700/api/buybike/${id}`)
            .then(res => { setBike(res.data); setLoading(false) })
            .catch(() => setLoading(false))
    }, [id])

    function handleChange(e) {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (!form.phone || form.phone.length < 10) {
            alert("Enter a valid 10-digit phone number"); return
        }
        setSubmitting(true)
        // Simulate order submission (replace with real API later)
        setTimeout(() => {
            setSubmitting(false)
            setSubmitted(true)
        }, 1200)
    }

    if (loading) return <div className="buynow-loading"><div className="buynow-spinner" /></div>

    if (!bike) return (
        <div className="buynow-loading">
            <p>Bike not found.</p>
            <button onClick={() => navigate('/buybike')}>Browse Bikes</button>
        </div>
    )

    const totalPayable = paymentType === "emi"
        ? bike.downPayment
        : bike.price

    return (
        <div className="buynow-page">

            <button className="buynow-back" onClick={() => navigate(-1)}>← Back</button>

            {submitted ? (
                <div className="buynow-success-page">
                    <div className="buynow-success-card">
                        <div className="buynow-success-icon">🎉</div>
                        <h2>Order Request Placed!</h2>
                        <p>Our sales team will contact you at <strong>{form.phone}</strong> within 24 hours to confirm your purchase of the <strong>{bike.name}</strong>.</p>
                        <div className="buynow-success-details">
                            <div><span>Bike</span><strong>{bike.name}</strong></div>
                            <div><span>Price</span><strong>₹{bike.price?.toLocaleString('en-IN')}</strong></div>
                            <div><span>Payment</span><strong>{paymentType === 'emi' ? `EMI — Down ₹${bike.downPayment?.toLocaleString('en-IN')}` : 'Full Payment'}</strong></div>
                            {selectedColor && <div><span>Color</span><strong>{selectedColor}</strong></div>}
                            <div><span>Delivery to</span><strong>{form.city}, {form.pincode}</strong></div>
                        </div>
                        <div className="buynow-success-btns">
                            <button onClick={() => navigate('/buybike')}>Browse More Bikes</button>
                            <button className="outline" onClick={() => navigate('/home')}>Go to Home</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="buynow-layout">

                    {/* LEFT — Bike summary */}
                    <div className="buynow-summary">
                        <div className="buynow-summary-card">
                            <img
                                src={bike.images?.[0]?.startsWith('http') ? bike.images[0] : `http://localhost:8700${bike.images?.[0]}`}
                                alt={bike.name}
                                onError={e => { e.target.src = `https://placehold.co/400x240?text=${bike.name}` }}
                            />
                            <div className="buynow-summary-info">
                                <h3>{bike.name}</h3>
                                <p>{bike.brand} • {bike.category} • {bike.yearOfManufacture}</p>
                                <p className="buynow-location">📍 {bike.location?.showroom}, {bike.location?.city}</p>

                                {/* Spec pills */}
                                <div className="buynow-spec-row">
                                    <span>⚙️ {bike.engineCC ? `${bike.engineCC}cc` : 'Electric'}</span>
                                    <span>⛽ {bike.fuelType}</span>
                                    <span>🔧 {bike.transmission}</span>
                                </div>

                                {/* Inclusions */}
                                <div className="buynow-incl-row">
                                    {bike.insuranceIncluded && <span>✅ Insurance</span>}
                                    {bike.rtoIncluded && <span>✅ RTO</span>}
                                    {bike.warranty && <span>🛡️ {bike.warranty} Warranty</span>}
                                </div>
                            </div>
                        </div>

                        {/* Color selector */}
                        {bike.colorsAvailable?.length > 0 && (
                            <div className="buynow-colors-section">
                                <p className="buynow-field-label">Select Color</p>
                                <div className="buynow-colors">
                                    {bike.colorsAvailable.map((c, i) => (
                                        <button
                                            key={i}
                                            className={`buynow-color-btn ${selectedColor === c ? 'selected' : ''}`}
                                            onClick={() => setSelectedColor(c)}
                                        >{c}</button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Payment type */}
                        <div className="buynow-payment-section">
                            <p className="buynow-field-label">Payment Option</p>
                            <div className="buynow-payment-options">
                                <label className={`buynow-payment-opt ${paymentType === 'full' ? 'selected' : ''}`}>
                                    <input type="radio" name="payment" value="full"
                                        checked={paymentType === 'full'}
                                        onChange={() => setPaymentType('full')} />
                                    <div>
                                        <strong>Full Payment</strong>
                                        <span>₹{bike.price?.toLocaleString('en-IN')}</span>
                                    </div>
                                </label>
                                {bike.emiPerMonth && (
                                    <label className={`buynow-payment-opt ${paymentType === 'emi' ? 'selected' : ''}`}>
                                        <input type="radio" name="payment" value="emi"
                                            checked={paymentType === 'emi'}
                                            onChange={() => setPaymentType('emi')} />
                                        <div>
                                            <strong>EMI — ₹{bike.emiPerMonth?.toLocaleString('en-IN')}/mo</strong>
                                            <span>Down: ₹{bike.downPayment?.toLocaleString('en-IN')}</span>
                                        </div>
                                    </label>
                                )}
                            </div>
                        </div>

                        {/* Price box */}
                        <div className="buynow-price-box">
                            <div className="buynow-price-row">
                                <span>Bike Price</span>
                                <span>₹{bike.price?.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="buynow-price-divider" />
                            <div className="buynow-price-row buynow-price-total">
                                <span>{paymentType === 'emi' ? 'Pay Now (Down)' : 'Total Payable'}</span>
                                <span>₹{totalPayable?.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — Buyer form */}
                    <div className="buynow-form-section">
                        <h2>Your Details</h2>
                        <p className="buynow-form-sub">Fill in your information and our team will reach out to complete the purchase.</p>

                        <form className="buynow-form" onSubmit={handleSubmit}>

                            <div className="buynow-form-row">
                                <div className="buynow-field">
                                    <label>Full Name *</label>
                                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                                </div>
                                <div className="buynow-field">
                                    <label>Phone Number *</label>
                                    <input name="phone" value={form.phone} onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX" required maxLength={13} />
                                </div>
                            </div>

                            <div className="buynow-field">
                                <label>Email Address *</label>
                                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
                            </div>

                            <div className="buynow-field">
                                <label>Delivery Address *</label>
                                <input name="address" value={form.address} onChange={handleChange} placeholder="House / Flat, Street, Locality" required />
                            </div>

                            <div className="buynow-form-row">
                                <div className="buynow-field">
                                    <label>City *</label>
                                    <input name="city" value={form.city} onChange={handleChange} placeholder="City" required />
                                </div>
                                <div className="buynow-field">
                                    <label>PIN Code *</label>
                                    <input name="pincode" value={form.pincode} onChange={handleChange}
                                        placeholder="6-digit PIN" required maxLength={6} />
                                </div>
                            </div>

                            <div className="buynow-field">
                                <label>Additional Message</label>
                                <textarea name="message" value={form.message} onChange={handleChange}
                                    rows={3} placeholder="Any specific requirements or questions..." />
                            </div>

                            <div className="buynow-terms">
                                <input type="checkbox" id="terms" required />
                                <label htmlFor="terms">I agree to the <a href="/contact">Terms & Conditions</a> and confirm the details above are correct.</label>
                            </div>

                            <button type="submit" className="buynow-submit-btn" disabled={submitting}>
                                {submitting ? "Placing Order..." : `Place Order — ₹${totalPayable?.toLocaleString('en-IN')} →`}
                            </button>

                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default BuyNow
