function Cart({ cartItems, removeFromCart }) {
    const total = cartItems.reduce(
  (sum, product) => sum + product.price,
  0
);
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <p>Total: ₹{total}</p>
      

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((product, index) => (
          <div className="cart-item"
           key={`${product.id}-${index}`}
           >
            <img src={product.image} alt={product.name} />
            <div>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => removeFromCart(index)}>Remove</button>
          </div>
          </div>
          
        ))
      )}
    </div>
  );
}

export default Cart;