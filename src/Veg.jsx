
import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart, decrementCart, incrementCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg() { //here veg component is taken
 
  const dispatch = useDispatch(); // dispatch used to update the cart items 

  const foodItems = [
    {
      id: 1,
      name: "Veg Biryani",
      price: 180,
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400"
    },
    {
      id: 2,
      name: "Masala Dosa",
      price: 90,
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400"
    },
    {
      id: 3,
      name: "Paneer Butter Masala",
      price: 190,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400"
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      price: 150,
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400"
    },
    {
      id: 5,
      name: "Idli Sambar",
      price: 70,
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400"
    },
    {
      id: 6,
      name: "Veg Pizza",
      price: 250,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
    },
    {
    id: 7,
    name: "Palak Paneer",
    price: 190,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400"
    },
    {
    id: 8,
    name: "Veg Manchurian",
    price: 140,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"
    },
    {
      id: 13,
    name: "Mushroom Masala",
    price: 190,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400"
    },
    {
    id: 10,
    name: "Veg Noodles",
    price: 120,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400"
    }
    
  ];

  return ( //return used to return the whatever content present that is displayed
    <div className="veg-page">

      <ToastContainer position="top-right" autoClose={5000} /> {/*toastcontainer is used to display the pop up messgaes */}

      <h1>Our Veg Menu</h1>
      <p>Choose Your Favourite Food</p>

      <div className="veg-container"> {/* div is a main class container*/}

        {foodItems.map((item) => (  

          <div className="veg-card" key={item.id}> {/*here displaying th item id */}

            <img src={item.image} alt={item.name} /> {/*here displaying th item name */}

            <h3>{item.name}</h3> 

            <h4>₹{item.price}</h4>

            <button
              onClick={() => {
                dispatch(addToCart(item));
                toast.success(item.name + " added to cart successfully!"); // here when user click on buttton onclik evet is triggered using dispatch hook and addthe item into cart
              }}
            >
              Add to Cart
            </button>
            



          </div>

        ))}

      </div>

    </div>
  );
}

export default Veg;
