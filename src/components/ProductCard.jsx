function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <p>{product.category}</p>

      <h3>{product.name}</h3>

      <p>⭐ {product.rating}</p>

      <div className="price">
        <span>₹{product.price}</span>
        <del>₹{product.oldPrice}</del>
      </div>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;