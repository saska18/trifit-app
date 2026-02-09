import HomeProductCard from "./HomeProductCard";
import "../styles/homeProducts.css";

function ProductsSection() {
  const products = [
    { id: 1, name: "Racket", price: 120, image: "/images/tennisracket.jpg" },
    { id: 2, name: "Shoes", price: 95, image: "/images/hoka.jpg" },
    { id: 3, name: "Tracksuit", price: 140, image: "/images/adidastrenerka.jpg" },
    { id: 4, name: "Top", price: 60, image: "/images/niketop.jpg" },
  ];

  return (
    <div className="products">
      <h3>Recommended products</h3>

      <div className="home-products-grid">
        {products.map(p => (
          <HomeProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}

export default ProductsSection;
