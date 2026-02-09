import "../styles/auth.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // useNavigate služi za preusmeravanje

import "../styles/auth.css";
import users from "../data/users"; // Importuj onaj tvoj niz

function Signup() {

const navigate = useNavigate();

  // 1. Pravimo "kutiju" (state) za podatke iz forme
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // 2. Funkcija koja uzima slovo po slovo dok kucaš i stavlja u formData
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = () => {
    // 3. Provera da li su polja prazna ili se lozinke ne podudaraju
    if (!formData.name || !formData.email || formData.password !== formData.confirmPassword) {
      alert("Proveri unos ili lozinke!");
      return;
    }

    // 4. Uzimamo ono što je trenutno u formData i guramo u users niz
    users.push({
      id: users.length + 1,
      name: formData.name,
      email: formData.email,
      password: formData.password
    });

    alert("Uspešno! Sad se uloguj.");
    navigate("/login"); // Idemo na login stranicu
  };
  
  return (
    <div className="auth-page">
      <div className="auth-image">
        <img src="/images/login.jpg" alt="Sport" />
      </div>

      <div className="auth-form-side">
        <div className="auth-form-box">
          <h2>Create account</h2>

             <input type="text" name="name" placeholder="Full name" onChange={handleChange}/>
          <input type="email" name="email" placeholder="Email address" onChange={handleChange}/>
          <input type="password" name="password" placeholder="Password" onChange={handleChange}/>
          <input type="password" name="confirmPassword" placeholder="Confirm password"onChange={handleChange} />

          <button className="auth-btn" onClick={handleSignup}>Sign up</button>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login" className="auth-link"> Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;

