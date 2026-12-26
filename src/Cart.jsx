
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  clearCart,
  decrementCart,
  incrementCart,
  removeFromCart
} from "./CartSlice";
import "./Cart.css";
import { toast, ToastContainer } from "react-toastify";
import { QRCode } from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart); //use selector used to acces the cart items form the store

  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity), //total amount is used to count total cart itmes amount 
    0
  );
  

  let dispatch = useDispatch(); //dispatch is used to update the cart items in the store
 
  // Customer email state
  const [customerEmail, setCustomerEmail] = useState("");
  

  // Checkout function
  const handleCheckout = () => {

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!"); //msg occurs
      return;
    }

    if (!customerEmail || !/^[^\s@]+@gmail\.com$/i.test(customerEmail)) {
      toast.error("Please enter a valid Gmail address!");
      return;
    }

    const templateParams = {   //here templete used in the emailjs according to that it will send to email in this templete
      order_id: "ORDER123",

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
      })),

      cost: {
        shipping: 50,
        tax: 100,
        total: (totalAmount + 50 + 100).toFixed(2),
      },

      email: customerEmail,
    };

    emailjs
      .send(
        "service_f23udyr",
        "template_mgb7vy4",
        templateParams,
        "12k-Ci5JpzCqo8Nql"
      )
      .then(() => {
        Swal.fire({
      icon: "success",
		
      title: "✅ Order Placed!",
      text: `Your order has been placed successfully.\nOrder ID: ${12345}`,

	  showConfirmButton: true,
	  confirmButtonText: "Track Order",
	  confirmButtonColor: "#2563eb", 
	  
	  showCancelButton: true,
      cancelButtonText: "Close",
      cancelButtonColor: "#ef4444", 

	  timer: 3000, 
      timerProgressBar: true,
    }).then(() => {
  const colors = ['#ff4d6d', '#ffbe0b', '#3a86ff', '#8338ec', '#06d6a0'];

  for (let i = 0; i < 30; i++) {
    const balloon = document.createElement('div');

    balloon.innerHTML = `
      <div style="
        width: 65px;
        height: 85px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50% 50% 45% 45%;
        position: relative;
        box-shadow: inset -10px -8px 15px #0002, inset 8px 5px 12px #fff5;
      ">
        <div style="
          position: absolute;
          bottom: -7px;
          left: 29px;
          width: 0;
          height: 0;
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 9px solid inherit;
        "></div>
      </div>
      <div style="height: 55px; width: 1px; background: #aaa; margin: auto;"></div>
    `;

    balloon.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}%;
      bottom: -180px;
      z-index: 99999;
      pointer-events: none;
      animation: floatBalloon ${5 + Math.random() * 5}s linear forwards;
    `;

    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 11000);
  }

  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes floatBalloon {
      to {
        transform: translateY(-120vh) rotate(15deg);
      }
    }
  `;
  document.head.appendChild(style);
}); 
      })
      .catch((error) => {
        alert("❌ Email sending failed:", error);
      });
  };

  return (

    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      <ToastContainer position="top-right" autoClose={5000} />

      <button onClick={() => {
        dispatch(clearCart());
        toast.error("Cart cleared!");
      }}>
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

            <button onClick={() => {
              dispatch(decrementCart(item));
              toast.error(item.name);
            }}>
              -
            </button>

            <button onClick={() => {
              dispatch(removeFromCart(item));
              toast.error(`Product ${item.name} removed from cart successfully!`);
            }}>
              Remove
            </button>

            <button onClick={() => {
              dispatch(incrementCart(item));
              toast.success(item.name);
            }}>
              +
            </button>

          </div>

        ))
      )}

      <h1>The Total Amount: ₹{totalAmount}</h1>

      {/* UPI Payment QR Code */}
      <QRCode
        value={`upi://pay?pa=7337086109-2@ibl&pn=A1Kitchens&am=${totalAmount.toFixed(2)}&cu=INR`}
      />

      {/* Customer Gmail Input */}
      
      <div className="email-section">

        <div>
        <label> 📧 Enter your Gmail to receive order confirmation </label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>


      </div>

      <button onClick={handleCheckout}>✅ Checkout & Send Email</button>

    </div>
    

  );
}

export default Cart;
