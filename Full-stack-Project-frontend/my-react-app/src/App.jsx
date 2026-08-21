import Sidenavbar from "./Components/SideNavbar/Sidenavbar";
import BuyBike from "./Pages/BuyBike/Buy.jsx";
import Home from "./Pages/Home/Home.jsx";
import RentBike from "./Pages/RentBike/Rent";
import Register from "./Pages/Register/Register.jsx";
import Login from "./Pages/Login/Login.jsx";
import SingleProduct from "./Pages/SingleProduct/SingleProduct.jsx";
import Profile from "./Pages/Profile/Profile.jsx";
import SingleRentBike from "./Pages/RentBike/SingleRentBike.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import Cart from "./Pages/Cart/Cart.jsx";
import Wishlist from "./Pages/Wishlist/Wishlist.jsx";
import SingleBuyBike from "./Pages/BuyBike/SingleBuyBike.jsx";
import Offers from "./Pages/Offers/Offers.jsx";
import AboutUs from "./Pages/AboutUs/AboutUs.jsx";
import ContactUs from "./Pages/ContactUs/ContactUs.jsx";
import BuyNow from "./Pages/BuyNow/BuyNow.jsx";
import RentBooking from "./Pages/RentBooking/RentBooking.jsx";
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'

function NotFound() {
    const navigate = useNavigate()
    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', minHeight: '70vh', gap: '16px',
            fontFamily: 'Arial, sans-serif', color: '#111827'
        }}>
            <span style={{ fontSize: '72px' }}>🏍️</span>
            <h1 style={{ fontSize: '48px', fontWeight: 800, color: '#4f46e5' }}>404</h1>
            <p style={{ fontSize: '18px', color: '#6b7280' }}>Oops! This road doesn't exist.</p>
            <button
                onClick={() => navigate('/home')}
                style={{ padding: '12px 28px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '9px', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}
            >
                Back to Home
            </button>
        </div>
    )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* No sidebar, no footer */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Sidebar + Footer layout */}
        <Route path="/*" element={
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: '100vh' }}>
            <div style={{ display: 'flex', flex: 1, alignItems: 'flex-start' }}>
              <Sidenavbar />
              <div style={{ flex: 1, overflow: 'auto' }}>
                <Routes>
                  <Route path="/home" element={<Home />} />
                  <Route path="/rentbike" element={<RentBike />} />
                  <Route path="/buybike" element={<BuyBike />} />
                  <Route path="/product/:id" element={<SingleProduct />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/rent-bike/:id" element={<SingleRentBike />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/buy-bike/:id" element={<SingleBuyBike />} />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/contact" element={<ContactUs />} />
                  <Route path="/buy-now/:id" element={<BuyNow />} />
                  <Route path="/rent-booking/:id" element={<RentBooking />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
            </div>
            <Footer />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
