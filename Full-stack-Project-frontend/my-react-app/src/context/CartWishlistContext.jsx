import { createContext, useContext, useEffect, useState, useCallback } from "react"
import axios from "axios"

const CartWishlistContext = createContext()

export function CartWishlistProvider({ children }) {
    const [cartCount, setCartCount] = useState(0)
    const [wishlistCount, setWishlistCount] = useState(0)
    const [token, setToken] = useState(() => localStorage.getItem('token'))

    // Fetch counts from the server for the current token
    const fetchCounts = useCallback((activeToken) => {
        if (!activeToken) {
            setCartCount(0)
            setWishlistCount(0)
            return
        }
        const headers = { Authorization: `Bearer ${activeToken}` }

        axios.get('http://localhost:8700/api/cart', { headers })
            .then(res => setCartCount(res.data.length))
            .catch(() => {})

        axios.get('http://localhost:8700/api/wishlist', { headers })
            .then(res => setWishlistCount(res.data.length))
            .catch(() => {})
    }, [])

    // Re-fetch whenever token changes
    useEffect(() => {
        fetchCounts(token)
    }, [token, fetchCounts])

    // Called after login — pass the new token so counts load immediately
    function onLogin(newToken) {
        setToken(newToken)
    }

    // Called after logout — resets UI counts but data stays in DB
    function onLogout() {
        setToken(null)
        setCartCount(0)
        setWishlistCount(0)
    }

    return (
        <CartWishlistContext.Provider value={{
            cartCount, setCartCount,
            wishlistCount, setWishlistCount,
            onLogin, onLogout
        }}>
            {children}
        </CartWishlistContext.Provider>
    )
}

export function useCartWishlist() {
    return useContext(CartWishlistContext)
}
