import { Link } from "react-router-dom";
import "../styles/products.css";

function ProductCard({ id, name, price, image }) {
  return (
    <div className="product-card">
      {/* SAMO OVO VODI NA PRODUCT PAGE */}
      <Link to={`/product/${id}`} className="product-link">
        <img src={image} alt={name} />
        <h3>{name}</h3>
      </Link>

      <p>${price}</p>

      {/* DUGME OSTALO NORMALNO */}
      <button className="add-to-cart">Add to cart</button>
    </div>
  );
}

export default ProductCard;
