import { useState } from "react"
import API from "../../api/api"
import { useNavigate } from "react-router-dom"
import './login.css'
import { useCartWishlist } from "../../context/CartWishlistContext"
import SpeedometerSweep from "../../Components/SpeedometerSweep/SpeedometerSweep"

function Login() {
    const [form, setForm] = useState({ email: '', password: '' })
    const [showPassword, setShowPassword] = useState(false)
    const [showSweep, setShowSweep] = useState(false)
    const [userName, setUserName] = useState('')
    const navigate = useNavigate()
    const { onLogin } = useCartWishlist()

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/

    async function handleSubmit(e) {
        e.preventDefault()

        if (!emailRegex.test(form.email)) {
            alert('Enter a valid email address')
            return
        }
        if (!passwordRegex.test(form.password)) {
            alert('Password must be 8+ chars, include 1 uppercase, 1 number, 1 special character')
            return
        }

        try {
            const res = await API.post('/api/auth/login', form)
            localStorage.setItem('token', res.data.token)
            localStorage.setItem('user', JSON.stringify(res.data.user))
            onLogin(res.data.token)
            setUserName(res.data.user?.name || 'Rider')
            setShowSweep(true)
        } catch (err) {
            const status = err.response?.status
            const msg = err.response?.data?.message

            if (!err.response) {
                alert('Cannot reach the server. Check if VITE_API_BASE_URL is set correctly on Vercel.')
            } else if (status === 400) {
                alert(msg || 'Invalid email or password.')
            } else if (status === 500) {
                alert('Server error. Backend may not be connected to the database.')
            } else {
                alert(msg || `Error ${status}: Login failed`)
            }
        }
    }

  return (
    <div className="login-page">

        {showSweep && (
            <SpeedometerSweep
                name={userName}
                onComplete={() => navigate('/home')}
            />
        )}        <div className="background-overlay"></div>

        {/* TOP LOGO */}
        <div className="brand-top">
            <span>BIKE</span>HUB
        </div>


        {/* LOGIN CARD */}
        <div className="auth-card">

            <div className="logo-icon">
                
            </div>

            <div className="logo-text">
                <span>BIKE</span>HUB
            </div>

            <p className="logo-subtitle">
                Ride. Explore. Buy or Rent.
            </p>


            <div className="welcome">

                <h2>Welcome Back!</h2>

                <p>
                    Login to continue your journey
                </p>

            </div>


            {/* LOGIN FORM */}
            <form
                className="auth-form"
                onSubmit={handleSubmit}
            >

                {/* EMAIL */}
                <div className="form-group">

                    <label>Email Address</label>

                    <div className="input-wrapper">

                        <span className="input-icon">
                            ✉
                        </span>

                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                </div>


                {/* PASSWORD */}
                <div className="form-group">

                    <label>Password</label>

                    <div className="input-wrapper">

                        <span className="input-icon">
                            🔒
                        </span>

                        <input
                            name="password"
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            value={form.password}
                            placeholder="Enter your password"
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() =>
                                setShowPassword(
                                    !showPassword
                                )
                            }
                        >
                            {showPassword
                                ? "🙈"
                                : "👁️"}
                        </button>

                    </div>

                </div>


                {/* FORGOT PASSWORD */}
                <div className="forgot-password">

                    <a href="/forgot-password">
                        Forgot Password?
                    </a>

                </div>


                {/* LOGIN BUTTON */}
                <button
                    type="submit"
                    className="auth-btn"
                >
                    Login
                </button>

            </form>


            {/* OR */}
            <div className="divider">

                <span></span>

                <p>OR CONTINUE WITH</p>

                <span></span>

            </div>


            {/* SOCIAL LOGIN */}
            <div className="social-buttons">

                {/* GOOGLE */}
                <button
                    type="button"
                    className="social-btn google-btn"
                    onClick={() =>
                        alert("Google login will be connected here")
                    }
                >

                    <span className="google-icon">
                        G
                    </span>

                    <span>
                        Continue with Google
                    </span>

                </button>


                {/* FACEBOOK */}
                <button
                    type="button"
                    className="social-btn facebook-btn"
                    onClick={() =>
                        alert("Facebook login will be connected here")
                    }
                >

                    <span className="facebook-icon">
                        f
                    </span>

                    <span>
                        Continue with Facebook
                    </span>

                </button>

            </div>


            {/* REGISTER */}
            <p className="auth-footer">

                Don't have an account?

                <a href="/">
                    Create Account
                </a>

            </p>

        </div>


        {/* BOTTOM FEATURES */}
        <div className="bottom-features">

            <div className="bottom-feature">

                <span>🏍️</span>

                <div>
                    <strong>Premium Bikes</strong>
                    <small>Top quality bikes</small>
                </div>

            </div>


            <div className="bottom-feature">

                <span>🛡️</span>

                <div>
                    <strong>Safe & Secure</strong>
                    <small>100% secure booking</small>
                </div>

            </div>


            <div className="bottom-feature">

                <span>🏷️</span>

                <div>
                    <strong>Best Prices</strong>
                    <small>Great deals</small>
                </div>

            </div>


            <div className="bottom-feature">

                <span>🎧</span>

                <div>
                    <strong>24/7 Support</strong>
                    <small>We're here for you</small>
                </div>

            </div>

        </div>


        {/* FOOTER */}
        <footer className="login-footer">

            <div className="footer-left">

                <span className="footer-logo">
                    <span>BIKE</span>HUB
                </span>

                <span className="footer-copy">
                    © 2026 BikeHub. All rights reserved.
                </span>

            </div>


            <div className="footer-links">

                <a href="/about">
                    About Us
                </a>

                <a href="/contact">
                    Contact
                </a>

                <a href="/privacy">
                    Privacy
                </a>

                <a href="/terms">
                    Terms
                </a>

            </div>


            <div className="footer-social">

                <a href="#" aria-label="Instagram">
                    ◎
                </a>

                <a href="#" aria-label="Facebook">
                    f
                </a>

                <a href="#" aria-label="Twitter">
                    𝕏
                </a>

            </div>

        </footer>

    </div>
)
}

export default Login
