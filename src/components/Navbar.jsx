import React from 'react'
import { Link } from "react-router-dom";

function Navbar({cartCount}) {
  return (
  <>
     <div className="announcement">
        Complimentary Shipping on Select Orders
      </div>
    <nav className="navbar">
        
        <div className="logo">
          <img src="img/logo jewll.webp" alt="logo" className='"LUXE Jewellery' />
        </div>

        <div>
         <ul className='nav-links'>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/Shop">Shop</Link></li>
          <li><Link to="/ProductDetail">Product Detail</Link></li>
          <li><Link to="/Cart">Cart</Link></li>
         </ul>
        </div>

        <div className="nav-icons">
          <button aria-label="Search">⌕</button>
          <button aria-label="Wishlist">♡</button>
         <button className="cart-button">
  🛒 Cart <span>{cartCount}</span>
         </button> 
        </div>
        
     
   </nav>
   </>
  )
}

export default Navbar