import { useCart } from "../context/CartContext";
import Footer from "../components/Footer";
import "../styles/cart.css";

function Cart() {
  const { cartItems, removeFromCart } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <div className="cart-page">
        <div className="cart-items">
          {cartItems.map((item, index) => (
            <div className="cart-card" key={index}>
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>Size: {item.size}</p>
                <p>Qty: {item.quantity}</p>
              </div>

              <div className="cart-price">${item.price * item.quantity}</div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(index)}
              >
                🗑 Remove
              </button>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <h2>Order summary</h2>
          <p>{cartItems.length} items</p>
          <p>Total: <strong>${total}</strong></p>
          <button className="checkout-btn">Continue</button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Cart;
