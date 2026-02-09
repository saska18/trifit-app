import "../styles/navbar.css";
import logo from "../assets/logo.jpg"; // your Trifit logo

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <img src={logo} alt="Trifit Logo" className="logo" />
      </div>

      <div className="nav-center">
        <input type="text" placeholder="Search..." />
      </div>

      <div className="nav-right">
        <span className="icon">👤</span>
        <span className="icon">🛒</span>
        <span className="icon">❤️</span>

        <button className="login-btn">Log in</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </header>
  );
}

export default Navbar;
