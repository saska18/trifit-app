import "../styles/hero.css";
import logo from "../assets/logo.jpg";
import heroImg from "../assets/tennis.jpg";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      
      {/* POZADINSKA SLIKA */}
      <img src={heroImg} alt="Tennis court" className="hero-bg" />

      {/* HEADER PREKO SLIKE */}
      <div className="hero-header">

        {/* LEVA STRANA */}
        <div className="left-section">
          <img
            src={logo}
            alt="TriFit"
            className="logo"
            onClick={() => navigate("/")}
            style={{ cursor: "pointer" }}
          />

          {/* TRI CRTICE ISPOD LOGOA */}
          <div
            className="hamburger"
            onClick={() => navigate("/products")}
            style={{ cursor: "pointer" }}
          >
            ☰
          </div>
        </div>

        {/* SEARCH */}
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
        </div>

        {/* DESNA STRANA */}
        <div className="right-section">
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/profile")}>👤</span>

          <span
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/cart")}
          >
            🛒
          </span>

          <span
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/favourites")}
          >
            ❤️
          </span>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Log in
          </button>

          <button
            className="signup-btn"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* STRELICE */}
      <button className="arrow left">❮</button>
      <button className="arrow right">❯</button>

    </section>
  );
}

export default Hero;
