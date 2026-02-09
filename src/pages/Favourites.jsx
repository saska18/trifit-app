import { useFavourites } from "../context/FavouritesContext";
import FavouriteCard from "../components/FavouriteCard";
import Footer from "../components/Footer";
import "../styles/products.css";

function Favourites() {
  const { favourites } = useFavourites();

  return (
    <>
      <div className="products-page">
        <h2 style={{ marginBottom: "30px" }}>My Favourites ❤️</h2>

        <div className="products-grid">
          {favourites.length === 0 ? (
            <p>No favourite products yet.</p>
          ) : (
            favourites.map(product => (
              <FavouriteCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Favourites;
