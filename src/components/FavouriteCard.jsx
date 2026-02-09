import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

function FavouriteCard({ product }) {
  const { removeFromFavourites } = useFavourites();

  return (
    <div className="product-card">
      {/* KLIK NA KARTICU → PRODUCT PAGE */}
      <Link to={`/product/${product.id}`} className="fav-card-link">
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
        <p>${product.price}</p>
      </Link>

      {/* REMOVE dugme NE SME da vodi na product page */}
      <button
        className="remove-fav-btn"
        onClick={() => removeFromFavourites(product.id)}
      >
        Remove
      </button>
    </div>
  );
}

export default FavouriteCard;
