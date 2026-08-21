import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { CartWishlistProvider } from './context/CartWishlistContext.jsx'

createRoot(document.getElementById('root')).render(
    <CartWishlistProvider>
        <App />
    </CartWishlistProvider>
)
