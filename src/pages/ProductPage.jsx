import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouritesContext"; // ❤️
import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import "../styles/productPage.css";

function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart(); 
  const { addToFavourites } = useFavourites(); // ❤️

  const product = products.find(p => p.id === Number(id));

  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) return <h2>Product not found</h2>;

  const handleAddToCart = () => {
    if (!size) {
      alert("Please select a size");
      return;
    }

    addToCart({
      ...product,
      size,
      quantity
    });
  };

  const handleAddToFavourites = () => {
    addToFavourites(product);
  };

  return (
    <>
      <div className="product-page">
        <div className="product-top">
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-info">
            <div className="rating">⭐⭐⭐⭐⭐</div>

            <div className="title-price">
              <h1>{product.name}</h1>
              <span className="price">${product.price}</span>
            </div>

            {/* SIZE + QUANTITY */}
            <div className="purchase-options">
              <div className="option-group">
                <label>Size</label>
                <select value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="">Select size</option>
                  <option>XS</option>
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XL</option>
                </select>
              </div>

              <div className="option-group">
                <label>Qty</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="product-actions">
              <button className="add-to-cart" onClick={handleAddToCart}>
                Add to cart
              </button>

              <button className="fav-btn" onClick={handleAddToFavourites}>
                ❤️
              </button>
            </div>

            <div className="availability">
              <label>Availability in stores:</label>
              <select>
                <option>Beograd</option>
                <option>Novi Sad</option>
                <option>Niš</option>
              </select>
            </div>
          </div>
        </div>

        <div className="similar-section">
          <h2>Similar products</h2>
          <div className="similar-grid">
            {products.slice(0, 4).map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProductPage;

