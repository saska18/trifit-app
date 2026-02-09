import "../styles/products.css";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import products from "../data/products"; // 👈 UVOZ ZAJEDNIČKIH PROIZVODA

function Products() {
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
            <input type="range" min="0" max="200" />
          </aside>

          {/* PROIZVODI DESNO */}
          <section className="products-grid">
            {products.map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </section>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Products;
