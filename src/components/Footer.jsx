import "../styles/footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h4>TriFit</h4>
          <p>Premium sportswear for performance and style.</p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <p>Men</p>
          <p>Women</p>
          <p>Shoes</p>
          <p>Accessories</p>
        </div>

        <div className="footer-col">
          <h4>Help</h4>
          <Link to="/contact" className="footer-link">Contact Us</Link>
          <p>Returns</p>
          <p>Shipping</p>
          <p>FAQs</p>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>Twitter</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 TriFit. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
