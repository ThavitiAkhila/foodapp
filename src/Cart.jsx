
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./CartSlice";
import "./Cart.css";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart);
  let dispatch = useDispatch();

  return (
    <div className="cart-container">
      <h1>🛒 My Cart Details</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <h3>Product Name: {item.name}</h3>
            <h3>Price: ₹{item.price}</h3>
            <h3>Quantity: {item.quantity}</h3>
            <h3>Total Price: ₹{item.price * item.quantity}</h3>

            <button onClick={() =>
              dispatch(removeFromCart(item.id))
            }>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
