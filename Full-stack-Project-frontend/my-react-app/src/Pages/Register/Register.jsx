import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import "./register.css"
import { useCartWishlist } from "../../context/CartWishlistContext"

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    })

    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()
    const { onLogin } = useCartWishlist()

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const passwordRegex =
        /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/

    async function handleSubmit(e) {

        e.preventDefault()

        if (!emailRegex.test(form.email)) {
            alert("Enter a valid email address")
            return
        }

        if (!passwordRegex.test(form.password)) {
            alert(
                "Password must be 8+ chars, include 1 uppercase, 1 number, 1 special character"
            )
            return
        }

        try {

            const res = await axios.post(
                "http://localhost:8700/api/auth/register",
                form
            )

            localStorage.setItem("token", res.data.token)
            localStorage.setItem("user", JSON.stringify(res.data.user))
            onLogin(res.data.token)
            navigate("/home")

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Register failed"
            )
        }
    }

    return (

        <div className="register-page">

            {/* Background overlay */}
            <div className="register-overlay"></div>


            {/* TOP LOGO */}

            <div className="register-top-logo">
                <span>BIKE</span>HUB
            </div>


            {/* TOP RIGHT TEXT */}

            <div className="top-right-text">
                Ride. Explore. Buy or Rent.
            </div>


            {/* LEFT FEATURES */}

            <div className="register-features">

                <div className="register-feature">

                    <div className="feature-icon">
                        🏍️
                    </div>

                    <div>
                        <strong>
                            Premium Bikes
                        </strong>

                        <small>
                            Top quality bikes
                        </small>
                    </div>

                </div>


                <div className="register-feature">

                    <div className="feature-icon">
                        🛡️
                    </div>

                    <div>
                        <strong>
                            Safe & Secure
                        </strong>

                        <small>
                            100% secure booking
                        </small>
                    </div>

                </div>


                <div className="register-feature">

                    <div className="feature-icon">
                        🏷️
                    </div>

                    <div>
                        <strong>
                            Best Prices
                        </strong>

                        <small>
                            Great deals
                        </small>
                    </div>

                </div>


                <div className="register-feature">

                    <div className="feature-icon">
                        🎧
                    </div>

                    <div>
                        <strong>
                            24/7 Support
                        </strong>

                        <small>
                            We're here for you
                        </small>
                    </div>

                </div>

            </div>


            {/* REGISTER CARD */}

            <div className="register-card">





                {/* LOGO */}

                <div className="register-logo">
                    <span>BIKE</span>HUB
                </div>


                <div className="register-subtitle">
                    Ride. Explore. Buy or Rent.
                </div>


                {/* ORANGE LINE */}

                <div className="orange-line"></div>


                {/* HEADING */}

                <div className="register-heading">

                    <h1>
                        Create Account
                    </h1>

                    <p>
                        Join us and start your journey
                    </p>

                </div>


                {/* FORM */}

                <form
                    className="register-form"
                    onSubmit={handleSubmit}
                >


                    {/* NAME */}

                    <div className="register-group">

                        <label>
                            Full Name
                        </label>

                        <div className="register-input">

                            <span>
                                👤
                            </span>

                            <input
                                name="name"
                                type="text"
                                placeholder="Enter your full name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                    </div>


                    {/* EMAIL */}

                    <div className="register-group">

                        <label>
                            Email Address
                        </label>

                        <div className="register-input">

                            <span>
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

                    <div className="register-group">

                        <label>
                            Password
                        </label>

                        <div className="register-input">

                            <span>
                                🔒
                            </span>

                            <input
                                name="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Create a password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="button"
                                className="register-eye"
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


                    {/* REGISTER BUTTON */}

                    <button
                        type="submit"
                        className="register-btn"
                    >
                        Register
                    </button>

                </form>


                {/* DIVIDER */}

                <div className="register-divider">

                    <span></span>

                    <p>
                        OR CONTINUE WITH
                    </p>

                    <span></span>

                </div>


                {/* SOCIAL */}

                <div className="register-social">

                    <button
                        type="button"
                        className="register-social-btn"
                        onClick={() =>
                            alert(
                                "Google login will be connected here"
                            )
                        }
                    >

                        <span className="google">
                            G
                        </span>

                        Continue with Google

                    </button>

                </div>


                {/* LOGIN */}

                <p className="register-login">

                    Already have an account?

                    <a href="/login">
                        Login
                    </a>

                </p>

            </div>


            {/* FOOTER */}

            <footer className="register-footer">

                <div className="footer-brand">

                    <span>
                        BIKE
                    </span>HUB

                    <small>
                        © 2026 BikeHub. All rights reserved.
                    </small>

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

                    <a href="#">
                        ◎
                    </a>

                    <a href="#">
                        f
                    </a>

                    <a href="#">
                        𝕏
                    </a>

                </div>

            </footer>

        </div>
    )
}

export default Register