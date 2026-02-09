import "../styles/products.css";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import products from "../data/products"; // 👈 UVOZ ZAJEDNIČKIH PROIZVODA
import { useState } from "react";

function Products() {
  const [maxPrice, setMaxPrice] = useState(200);

  // 3. Filtriraj proizvode na osnovu cene
  const filteredProducts = products.filter(p => p.price <= maxPrice);
  return (
    <>
      <div className="products-page">
        <div className="products-layout">

          {/* FILTERI LEVO */}
          <aside className="filters">
            <h3>Sport Categories</h3>
            <ul>
              <li>Running</li>
              <li>Tennis</li>
              <li>Fitness</li>
              <li>Football</li>
              <li>Basketball</li>
              <li>Yoga</li>
              <li>Boxing</li>
            </ul>

            <h3>Size</h3>
            <div className="sizes">
              <button>XS</button>
              <button>S</button>
              <button>M</button>
              <button>L</button>
              <button>XL</button>
            </div>

            <h3>Price</h3>
            <input 
                type="range" 
                min="0" 
                max="300" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
              <p>Max price: <strong>${maxPrice}</strong></p>
          </aside>

          {/* PROIZVODI DESNO */}
        <section className="products-grid">
            {/* 5. Mapiraj filtrirane proizvode umesto svih */}
            {filteredProducts.length > 0 ? (
              filteredProducts.map(p => (
                <ProductCard key={p.id} {...p} />
              ))
            ) : (
              <p>No products found under ${maxPrice}</p>
            )}
          </section>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Products;