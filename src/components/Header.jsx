import { Link } from "react-router-dom";
import "../styles/header.css";
import logo from "../assets/logo.jpg";

function Header() {
  return (
    <header className="header">
      {/* LEVO — LOGO */}
      <div className="header-left">
        <Link to="/">
          <img src={logo} alt="TriFit" className="header-logo" />
        </Link>
      </div>

      {/* SREDINA — SEARCH */}
      <div className="header-center">
        <input type="text" placeholder="Search products..." />
      </div>

      {/* DESNO — IKONICE + AUTH */}
      <div className="header-right">
        {/* 👤 PROFIL */}
        <Link to="/profile" className="icon">👤</Link>

        {/* ❤️ FAVOURITES */}
        <Link to="/favourites" className="icon">❤️</Link>

        {/* 🛒 KORPA */}
        <Link to="/cart" className="icon cart-icon">🛒</Link>

        <Link to="/login" className="auth-link">Log in</Link>
        <Link to="/signup" className="auth-btn">Sign up</Link>
      </div>
    </header>
  );
}

export default Header;

