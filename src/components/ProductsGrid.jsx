import "../styles/productsGrid.css";

function ProductsGrid() {
  return (
    <div className="products-grid">
      <div className="product-card">
        <img src="/images/shoe1.jpg" alt="product" />
        <h3>Tennis Pro Shoes</h3>
        <p>$120</p>
      </div>

      <div className="product-card">
        <img src="/images/shoe2.jpg" alt="product" />
        <h3>Running X Shoes</h3>
        <p>$95</p>
      </div>

      <div className="product-card">
        <img src="/images/shoe3.jpg" alt="product" />
        <h3>Court Elite Shoes</h3>
        <p>$140</p>
      </div>
    </div>
  );
}

export default ProductsGrid;
