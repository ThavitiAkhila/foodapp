
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  clearCart,
  decrementCart,
  incrementCart,
  removeFromCart
} from "./CartSlice";

import { applyCupon } from "./CuponSlice";

import "./Cart.css";

import { toast, ToastContainer } from "react-toastify";
import { QRCode } from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

function Cart() {

  const dispatch = useDispatch();

  const [cupon, setCupon] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  // Get cart items from Redux
  let cartItems = useSelector(
    (globalState) => globalState.cart
  );

  // Get coupon details from Redux
  let { code, discount, applied, message } = useSelector(
    (globalState) => globalState.cuponDetails
  );

  // Calculate total cart amount
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  // Coupon discount calculation
  let couponDiscountAmount = applied
    ? (totalAmount * discount) / 100
    : 0;

  // Amount after coupon discount
  let amountAfterDiscount =
    totalAmount - couponDiscountAmount;

  // Final net amount
  let netAmount = amountAfterDiscount;

  // Apply Coupon Function
  const handleApplyCoupon = () => {

    if (cupon.trim() === "") {
      toast.error("Please enter coupon code!");
      return;
    }

    dispatch(applyCupon(cupon.trim()));

  };

  // Checkout Function
  const handleCheckout = () => {

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!customerEmail || !/^[^\s@]+@gmail\.com$/i.test(customerEmail)) {
      toast.error("Please enter a valid Gmail address!");
      return;
    }

    const templateParams = {

      order_id: "ORDER123",

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
      })),

      cost: {
        subtotal: totalAmount.toFixed(2),
        coupon_code: applied ? code : "No Coupon",
        coupon_discount: couponDiscountAmount.toFixed(2),
        amount_after_discount: amountAfterDiscount.toFixed(2),
        total: netAmount.toFixed(2),
      },

      email: customerEmail,

    };

    emailjs.send(
      "service_f23udyr",
      "template_mgb7vy4",
      templateParams,
      "12k-Ci5JpzCqo8Nql"
    )

    .then(() => {

      Swal.fire({

        icon: "success",

        title: "🎉 Order Placed!",

        text: `Your order has been placed successfully.
        Order ID: 12345`,

        showConfirmButton: true,
        confirmButtonText: "Track Order",
        confirmButtonColor: "#2563eb",

        showCancelButton: true,
        cancelButtonText: "Close",
        cancelButtonColor: "#ef4444",

        timer: 3000,
        timerProgressBar: true,

      }).then(() => {

  // Flying Balloon Animation

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "999999";

  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  const colors = [
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF69B4"
  ];

  const balloons = [];

  for (let i = 0; i < 30; i++) {
    balloons.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 500,
      size: 18 + Math.random() * 15,
      speed: 1 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      sway: Math.random() * 6
    });
  }

  function drawBalloon(b) {

    ctx.save();
    ctx.translate(b.x, b.y);

    // Balloon body
    ctx.beginPath();
    ctx.ellipse(0, 0, b.size * 0.7, b.size, 0, 0, Math.PI * 2);

    ctx.fillStyle = b.color;
    ctx.shadowColor = b.color;
    ctx.shadowBlur = 8;
    ctx.fill();

    // Balloon shine
    ctx.beginPath();
    ctx.ellipse(
      -b.size * 0.25,
      -b.size * 0.35,
      b.size * 0.12,
      b.size * 0.25,
      -0.4, 0, Math.PI * 2
    );
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.fill();

    // Balloon knot
    ctx.beginPath();
    ctx.moveTo(-4, b.size - 2);
    ctx.lineTo(4, b.size - 2);
    ctx.lineTo(0, b.size + 5);
    ctx.fillStyle = b.color;
    ctx.fill();

    // Balloon string
    ctx.beginPath();
    ctx.moveTo(0, b.size + 5);
    ctx.quadraticCurveTo(8, b.size + 20, 0, b.size + 35);
    ctx.strokeStyle = "#777777";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
  }

  function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    balloons.forEach(b => {

      b.y -= b.speed;
      b.x += Math.sin(Date.now() / 500 + b.sway) * 0.7;

      drawBalloon(b);

      if (b.y < -60) {
        b.y = canvas.height + 50;
        b.x = Math.random() * canvas.width;
      }

    });

    requestAnimationFrame(animate);
  }

  animate();

});

    })

    .catch((error) => {

      console.log(error);

      alert("Email sending failed!");

    });

  };

  return (

    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      <ToastContainer
        position="top-right"
        autoClose={5000}
      />

      {/* Clear Cart Button */}
      <button onClick={() => {

        dispatch(clearCart());
        toast.error("Cart cleared!");

      }}>
        Clear Cart
      </button>

      {/* Display Cart Items */}
      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty!</h2>

      ) : (

        cartItems.map((item) => (

          <div className="cart-item" key={item.id}>

            <h3>Product Name: {item.name}</h3>

            <h3>Price: ₹{item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            <h3>
              Total Price: ₹{item.price * item.quantity}
            </h3>

            {/* Decrement Button */}
            <button onClick={() => {

              dispatch(decrementCart(item));
              toast.error(item.name);

            }}>
              -
            </button>

            {/* Remove Button */}
            <button onClick={() => {

              dispatch(removeFromCart(item));

              toast.error(
                `Product ${item.name} removed from cart successfully!`
              );

            }}>
              Remove
            </button>

            {/* Increment Button */}
            <button onClick={() => {

              dispatch(incrementCart(item));
              toast.success(item.name);

            }}>
              +
            </button>

          </div>

        ))

      )}

      {/* Cart Total */}
      <h2>
        Cart Total: ₹{totalAmount.toFixed(2)}
      </h2>

      {/* UPI Payment QR Code */}
      <h3>Scan to Pay</h3>

      <QRCode
        value={`upi://pay?pa=7337086109-2@ibl&pn=A1Kitchens&am=${netAmount.toFixed(2)}&cu=INR`}
      />

      {/* Coupon Section */}
      <div className="coupon-section">

        <h2>🎟️ Apply Coupon</h2>

        <input
          type="text"
          value={cupon}
          onChange={(e) => setCupon(e.target.value)}
          placeholder="Enter Coupon Code"
        />

        <button onClick={handleApplyCoupon}>
          Submit
        </button>

        {/* Coupon Success Message */}
        {applied && (

          <div className="coupon-success">

            <h3 style={{ color: "green" }}>
              ✅ {message}
            </h3>

            <h3>Coupon Code: {code}</h3>

            <h3>You Got {discount}% Off!</h3>

            <h3>
              Discount Amount: ₹{couponDiscountAmount.toFixed(2)}
            </h3>

          </div>

        )}

      </div>

      {/* Final Bill Details */}
      <div className="bill-section">

        <h2>🧾 Bill Details</h2>

        <h3>
          Cart Total: ₹{totalAmount.toFixed(2)}
        </h3>

        <h3>
          Coupon Discount: - ₹{couponDiscountAmount.toFixed(2)}
        </h3>

        <h3>
          Amount After Discount: ₹{amountAfterDiscount.toFixed(2)}
        </h3>

        <hr />

        <h2 style={{ color: "green" }}>
          Net Amount: ₹{netAmount.toFixed(2)}
        </h2>

      </div>

      {/* Customer Gmail Input */}
      <div className="email-section">

        <label>
          📧 Enter your Gmail to receive order confirmation
        </label>

        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />

      </div>

      {/* Checkout Button */}
      <button onClick={handleCheckout}>
        ✅ Checkout & Send Email
      </button>

    </div>

  );

}

export default Cart;