import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    login(email,password);       // 🔐 čuvamo korisnika
    navigate("/");       // vrati na home
  };

  return (
    <div className="auth-page">
      <div className="auth-image">
        <img src="/images/login.jpg" alt="Sport" />
      </div>

      <div className="auth-form-side">
        <form className="auth-form-box" onSubmit={handleLogin}>
          <h2>Log in</h2>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="auth-btn" >Log in</button>

          <p className="auth-switch">
            Don’t have an account?
            <Link to="/signup" className="auth-link"> Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;