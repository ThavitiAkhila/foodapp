
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";
import "./Cart.css";
import { toast, ToastContainer } from "react-toastify";
import {QRCode} from "react-qr-code";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart); //useselector is used to update the cart 

  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0); //here total cart items price calculated

  let dispatch = useDispatch(); //dispatch is used to update the cart page

  return (
    <div className="cart-container"> 
      <h1>🛒 My Cart Details</h1>
        <ToastContainer position="top-right" autoClose={5000} /> {/*toastcontainer is used to display pop ups*/}
<button onClick={() => {dispatch(clearCart());toast.error(`cart cleared!`);}}>  {/*clear cart occurs onclick even triggered using dispatch hook to claer the cart */}
                Clear Cart
              </button>

      {cartItems.length === 0 ? ( 
        <h2>Your Cart is Empty!</h2>
      ) : (
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <h3>Product Name: {item.name}</h3>
            <h3>Price: ₹{item.price}</h3>
            <h3>Quantity: {item.quantity}</h3>
            <h3>Total Price: ₹{item.price * item.quantity}</h3>
            <button
              onClick={() => {
                dispatch(decrementCart(item));
                toast.error(item.name);
              }}
            >
              -
            </button>
            <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  {/*user click on button onclick event is triggered using dispatch hookk to remove item in cart */}
                Remove
              </button>
            <button
              onClick={() => {
                dispatch(incrementCart(item));
                toast.success(item.name);  {/*user click on button onclick event is triggered using dispatch hookk to incremnt item in cart nad get pop up success msg */}
              }}
            >
              +
            </button>


            
            
          </div>
        ))
      )}
      <h1>The total Amount {totalAmount} </h1>
      <QRCode value = {`upi://pay?pa=7337086109-2@ibl&pn=A1Kitchens&am=${totalAmount.toFixed(2)}&cu=INR`} />
    </div>
  );//qrcode is displayed 
}

export default Cart;

