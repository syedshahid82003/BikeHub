import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./sidenavbar.css";
import axios from "axios";
import { useCartWishlist } from "../../context/CartWishlistContext";

function getRouteForTitle(title) {
    switch (title.toLowerCase()) {
        case 'home': return '/home'
        case 'rent a bike': return '/rentbike'
        case 'buy a bike': return '/buybike'
        case 'offers': return '/offers'
        case 'profile': return '/profile'
        case 'about us': return '/about'
        case 'contact us': return '/contact'
        default: return '/'
    }
}

function Sidenavbar() {
  const [menuData, setMenuData] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'))
  const user = JSON.parse(localStorage.getItem('user'))
  const { cartCount, wishlistCount, onLogout } = useCartWishlist()
  const navigate = useNavigate()
  const location = useLocation()

  // Keep isLoggedIn in sync when token changes (login/logout)
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('token'))
  }, [location.pathname])

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    onLogout()
    navigate('/')
  }

  useEffect(() => {
    axios.get("http://localhost:8700/api/products")
      .then((response) => {
        console.log(response.data);
        setMenuData(response.data);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
      });
  }, []);

 return (
    <div className={`sidenav ${collapsed ? "sidenav--collapsed" : ""}`}>
      <div className="sidenav__header">
        <span className="sidenav__logo">
          {!collapsed && (
            <>
              <span style={{ color: '#ffffff' }}>Bike</span>
              <span style={{ color: '#ff3025' }}>Hub</span>
            </>
          )}
        </span>
        <button
          className="sidenav__toggle"
          onClick={(e) => { e.stopPropagation(); setCollapsed((prev) => !prev) }}
        >
          {collapsed ? "☰" : "✕"}
        </button>
      </div>

      <ul className="sidenav__list">
        {menuData.map((item) => {
          const route = getRouteForTitle(item.title)
          const isActive = location.pathname === route
          return (
          <li key={item._id}>
            <Link to={route} style={{ textDecoration: 'none', color: 'inherit' }}>
              <button className={`sidenav__item ${isActive ? "sidenav__item--active" : ""}`}>
                <span className="sidenav__icon">➡️</span>
                {!collapsed && <span className="sidenav__label">{item.title}</span>}
              </button>
            </Link>
          </li>
          )
        })}
      </ul>

      <div className="sidenav__footer">
        {isLoggedIn && (
          <>
            <Link to="/cart" style={{ textDecoration: 'none' }}>
              <button className="sidenav__item">
                <span className="sidenav__icon cart-icon-target">🛒</span>
                {!collapsed && (
                  <span className="sidenav__label">
                    Cart {cartCount > 0 && <span className="sidenav__badge">{cartCount}</span>}
                  </span>
                )}
                {collapsed && cartCount > 0 && <span className="sidenav__badge sidenav__badge--dot">{cartCount}</span>}
              </button>
            </Link>
            <Link to="/wishlist" style={{ textDecoration: 'none' }}>
              <button className="sidenav__item">
                <span className="sidenav__icon">♡</span>
                {!collapsed && (
                  <span className="sidenav__label">
                    Wishlist {wishlistCount > 0 && <span className="sidenav__badge">{wishlistCount}</span>}
                  </span>
                )}
                {collapsed && wishlistCount > 0 && <span className="sidenav__badge sidenav__badge--dot">{wishlistCount}</span>}
              </button>
            </Link>
            <button className="sidenav__item sidenav__logout" onClick={handleLogout}>
              <span className="sidenav__icon">🚪</span>
              {!collapsed && <span className="sidenav__label">Logout</span>}
            </button>
            <div className="sidenav__item">
              <span className="sidenav__icon">👤</span>
              {!collapsed && <span className="sidenav__label">{user?.name}</span>}
            </div>
          </>
        )}
        {!isLoggedIn && (
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <button className="sidenav__item sidenav__signup">
              <span className="sidenav__icon">👤</span>
              {!collapsed && <span className="sidenav__label">Login</span>}
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}



export default Sidenavbar;
