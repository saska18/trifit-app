import "../styles/auth.css";
import { Link } from "react-router-dom";


function Signup() {


  
  return (
    <div className="auth-page">
      <div className="auth-image">
        <img src="/images/login.jpg" alt="Sport" />
      </div>

      <div className="auth-form-side">
        <div className="auth-form-box">
          <h2>Create account</h2>

          <input type="text" placeholder="Full name" />
          <input type="email" placeholder="Email address" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm password" />

          <button className="auth-btn">Sign up</button>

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

