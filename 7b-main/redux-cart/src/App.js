import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./features/cart/cartSlice";
import Cart from "./features/cart/Cart";
import "./App.css";

function App() {
  const dispatch = useDispatch();

  const products = [
    { id: 1, name: "Smartphone", price: 299.99 },
    { id: 2, name: "Tablet", price: 449.99 },
    { id: 3, name: "Smartwatch", price: 199.99 },
  ];

  return (
    <div className="container">
      <h1 className="title">🛒 Shopping Cart</h1>

      <div className="product-list">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <span>{p.name} - ${p.price}</span>
            <button
              className="add-btn"
              onClick={() => dispatch(addToCart(p))}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <Cart />
    </div>
  );
}

export default App;