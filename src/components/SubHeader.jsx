import { Link } from "react-router-dom";
import "../styles/subheader.css";

function SubHeader() {
  return (
    <div className="subheader">
      <Link to="/products" className="menu-icon">
        ☰
      </Link>

      <div className="categories">
        <Link to="/products?category=clothes">Clothes</Link>
        <Link to="/products?category=footwear">Footwear</Link>
        <Link to="/products?category=equipment">Equipment</Link>
      </div>
    </div>
  );
}

export default SubHeader;
