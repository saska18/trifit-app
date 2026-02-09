import { Link } from "react-router-dom";
import "../styles/categoryMenu.css";

function CategoryMenu() {
  return (
    <div className="category-menu">
      <Link to="/products" className="category-line">Clothes</Link>
      <Link to="/products" className="category-line">Footwear</Link>
      <Link to="/products" className="category-line">Equipment</Link>
      <Link to="/products" className="category-line">All Products</Link>
    </div>
  );
}

export default CategoryMenu;
