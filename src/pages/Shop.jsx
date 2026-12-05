import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Shop({ addToCart }) {
  return (
    <div className="shop">
      <h1>Our Jewellery Collection</h1>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Shop;