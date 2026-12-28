
import React, { useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  clearCart,
  decrementCart,
  incrementCart,
  removeFromCart
} from "./CartSlice";



import "./Cart.css";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { QRCode } from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { applyCupon } from "./cuponSlice";

// Balloon Animation Function
const startBalloonAnimation = () => {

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

  if (!ctx) {
    canvas.remove();
    return;
  }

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
    "#FF69B4",
    "#FFA500",
    "#800080"
  ];

  const balloons = [];

  for (let i = 0; i < 30; i++) {

    balloons.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 500,
      size: 18 + Math.random() * 15,
      speed: 1 + Math.random() * 2,
      color: colors[
        Math.floor(Math.random() * colors.length)
      ],
      sway: Math.random() * 6
    });

  }

  function drawBalloon(b) {

    ctx.save();

    ctx.translate(b.x, b.y);

    // Balloon body
    ctx.beginPath();

    ctx.ellipse(
      0,
      0,
      b.size * 0.7,
      b.size,
      0,
      0,
      Math.PI * 2
    );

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
      -0.4,
      0,
      Math.PI * 2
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

    ctx.quadraticCurveTo(
      8,
      b.size + 20,
      0,
      b.size + 35
    );

    ctx.strokeStyle = "#777777";
    ctx.lineWidth = 1;

    ctx.stroke();

    ctx.restore();

  }

  let animationFrame;
  const startTime = Date.now();

  function animate() {

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    balloons.forEach((b) => {

      b.y -= b.speed;

      b.x += Math.sin(
        Date.now() / 500 + b.sway
      ) * 0.7;

      drawBalloon(b);

      if (b.y < -60) {

        b.y = canvas.height + 50;
        b.x = Math.random() * canvas.width;

      }

    });

    // Stop animation after 5 seconds
    if (Date.now() - startTime < 5000) {

      animationFrame = requestAnimationFrame(animate);

    } else {

      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resize);

      canvas.remove();

    }

  }

  animate();

};


function Cart() {

  const dispatch = useDispatch();

  const [cupon, setCupon] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const checkoutLock = useRef(false);

  // Get cart items from Redux
  const cartItems = useSelector(
    (globalState) => globalState.cart
  ) || [];

  // Get coupon details from Redux
  const couponDetails = useSelector(
    (globalState) => globalState.cuponDetails
  ) || {};

  const {
    code = "",
    discount = 0,
    applied = false,
    message = ""
  } = couponDetails;

  // Calculate total cart amount
  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  // Calculate coupon discount
  const couponDiscountAmount = applied
    ? (totalAmount * Number(discount)) / 100
    : 0;

  // Calculate amount after discount
  const amountAfterDiscount =
    totalAmount - couponDiscountAmount;

  // Final amount
  const netAmount = Math.max(0, amountAfterDiscount);

  // Apply Coupon Function
  const handleApplyCoupon = () => {

    if (cupon.trim() === "") {

      toast.error("Please enter coupon code!");

      return;

    }

    if (cartItems.length === 0) {

      toast.error("Your cart is empty!");

      return;

    }

    dispatch(applyCupon(cupon.trim()));

  };


  // Checkout Function
  const handleCheckout = async () => {

    // Prevent multiple checkout requests
    if (checkoutLock.current) {
      return;
    }

    if (cartItems.length === 0) {

      toast.error("Your cart is empty!");

      return;

    }

    // Validate Gmail
    if (
      !customerEmail.trim() ||
      !/^[^\s@]+@gmail\.com$/i.test(customerEmail.trim())
    ) {

      toast.error("Please enter a valid Gmail address!");

      return;

    }

    checkoutLock.current = true;
    setIsCheckingOut(true);

    // Generate unique order ID
    const orderId =
      "ORDER" + Date.now();

    // EmailJS template parameters
    const templateParams = {

      order_id: orderId,

      orders: cartItems.map((item) => ({

        name: item.name,

        price: (
          Number(item.price) *
          Number(item.quantity)
        ).toFixed(2),

        units: item.quantity

      })),

      cost: {

        subtotal: totalAmount.toFixed(2),

        coupon_code: applied ? code : "No Coupon",

        coupon_discount:
          couponDiscountAmount.toFixed(2),

        amount_after_discount:
          amountAfterDiscount.toFixed(2),

        total: netAmount.toFixed(2)

      },

      email: customerEmail.trim()

    };

    try {

      // Send order confirmation email
      await emailjs.send(

        "service_f23udyr",

        "template_mgb7vy4",

        templateParams,

        "12k-Ci5JpzCqo8Nql"

      );

      toast.success("Order confirmation email sent!");

      // Show success popup
      await Swal.fire({

        icon: "success",

        title: "🎉 Order Placed!",

        text: `Your order has been submitted successfully. Order ID: ${orderId}`,

        showConfirmButton: true,

        confirmButtonText: "Track Order",

        confirmButtonColor: "#2563eb",

        showCancelButton: true,

        cancelButtonText: "Close",

        cancelButtonColor: "#ef4444",

        timer: 5000,

        timerProgressBar: true

      });

      // Start balloon animation
      startBalloonAnimation();

      // Note: Cart is not cleared automatically.
      // Clear it after payment/order confirmation.

    } catch (error) {

      console.error("Checkout Error:", error);

      toast.error(
        "Order email could not be sent. Please try again."
      );

    } finally {

      checkoutLock.current = false;

      setIsCheckingOut(false);

    }

  };


  return (

    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

      {/* Clear Cart Button */}
      <button
        onClick={() => {

          if (cartItems.length === 0) {

            toast.info("Your cart is already empty!");

            return;

          }

          dispatch(clearCart());

          toast.success("Cart cleared successfully!");

        }}
      >
        Clear Cart
      </button>


      {/* Display Cart Items */}
      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty!</h2>

      ) : (

        cartItems.map((item) => (

          <div
            className="cart-item"
            key={item.id}
          >

            <h3>
              Product Name: {item.name}
            </h3>

            <h3>
              Price: ₹{Number(item.price).toFixed(2)}
            </h3>

            <h3>
              Quantity: {item.quantity}
            </h3>

            <h3>
              Total Price: ₹
              {(
                Number(item.price) *
                Number(item.quantity)
              ).toFixed(2)}
            </h3>


            {/* Decrement Button */}
            <button
              onClick={() => {

                dispatch(decrementCart(item));

                toast.info(
                  `${item.name} quantity decreased`
                );

              }}
            >
              -
            </button>


            {/* Remove Button */}
            <button
              onClick={() => {

                dispatch(removeFromCart(item));

                toast.success(
                  `Product ${item.name} removed successfully!`
                );

              }}
            >
              Remove
            </button>


            {/* Increment Button */}
            <button
              onClick={() => {

                dispatch(incrementCart(item));

                toast.success(
                  `${item.name} quantity increased`
                );

              }}
            >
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
      {cartItems.length > 0 && (

        <div className="payment-section">

          <h3>📱 Scan to Pay</h3>

          <QRCode
            value={`upi://pay?pa=7337086109-2@ibl&pn=A1Kitchens&am=${netAmount.toFixed(2)}&cu=INR`}
            size={200}
          />

          <h3>
            Payment Amount: ₹{netAmount.toFixed(2)}
          </h3>

          <p>
            Scan this QR code using a supported UPI app.
          </p>

        </div>

      )}


      {/* Coupon Section */}
      <div className="coupon-section">

        <h2>🎟️ Apply Coupon</h2>

        <input
          type="text"
          value={cupon}
          onChange={(e) =>
            setCupon(e.target.value)
          }
          placeholder="Enter Coupon Code"
        />

        <button
          onClick={handleApplyCoupon}
        >
          Submit
        </button>


        {/* Coupon Success Message */}
        {applied && (

          <div className="coupon-success">

            <h3 style={{ color: "green" }}>
              ✅ {message}
            </h3>

            <h3>
              Coupon Code: {code}
            </h3>

            <h3>
              You Got {discount}% Off!
            </h3>

            <h3>
              Discount Amount: ₹
              {couponDiscountAmount.toFixed(2)}
            </h3>

          </div>

        )}

        {!applied && message && (

          <h3 style={{ color: "red" }}>
            {message}
          </h3>

        )}

      </div>


      {/* Final Bill Details */}
      <div className="bill-section">

        <h2>🧾 Bill Details</h2>

        <h3>
          Cart Total: ₹{totalAmount.toFixed(2)}
        </h3>

        <h3>
          Coupon Discount: - ₹
          {couponDiscountAmount.toFixed(2)}
        </h3>

        <h3>
          Amount After Discount: ₹
          {amountAfterDiscount.toFixed(2)}
        </h3>

        <hr />

        <h2 style={{ color: "green" }}>
          Net Amount: ₹{netAmount.toFixed(2)}
        </h2>

      </div>


      {/* Customer Gmail Input */}
      <div className="email-section">

        <label htmlFor="customerEmail">
          📧 Enter your Gmail to receive order confirmation
        </label>

        <input
          id="customerEmail"
          type="email"
          value={customerEmail}
          onChange={(e) =>
            setCustomerEmail(e.target.value)
          }
          placeholder="you@gmail.com"
        />

      </div>


      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        disabled={isCheckingOut || cartItems.length === 0}
      >

        {isCheckingOut
          ? "Processing Order..."
          : "✅ Checkout & Send Email"}

      </button>

    </div>

  );

}

export default Cart;
