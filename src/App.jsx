import {useState} from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
function App() {
   const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    setCartItems((previousItems) => [
      ...previousItems,
      product
    ]);
  }
  function removeFromCart(indexToRemove) {
  setCartItems((previousItems) =>
    previousItems.filter((_, index) => index !== indexToRemove)
  );
}

  return (
    <>
      <Navbar cartCount={cartItems.length} />
     <Routes>
        <Route
          path="/"
          element={<Shop addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    
 </> )
}

export default App
