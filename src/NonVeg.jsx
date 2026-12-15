
import React, { useState } from "react";
import "./NonVeg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NonVeg() {

  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const foodItems = [
    {
      id: 1,
      name: "Chicken Biryani",
      category: "Chicken",
      price: 220,
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400"
    },
    {
      id: 2,
      name: "Butter Chicken",
      category: "Chicken",
      price: 260,
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"
    },
    {
      id: 3,
      name: "Mutton Biryani",
      category: "Mutton",
      price: 320,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400"
    },
    {
      id: 4,
      name: "Fish Fry",
      category: "Seafood",
      price: 230,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400"
    },
    {
      id: 5,
      name: "Chicken Burger",
      category: "Fast Food",
      price: 160,
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400"
    },
    {
      id: 6,
      name: "Egg Fried Rice",
      category: "Egg",
      price: 130,
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400"
    },
    {
    id: 7,
    name: "Fish Curry",
    price: 220,
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400"
    },
    {
    id: 8,
    name: "Fish Fry",
    price: 200,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400"
    },
    {
    id: 9,
    name: "Chicken Momos",
    price: 140,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400"
    },
    {
    id: 10,
    name: "Chilli Chicken",
    price: 190,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"
    }
  ];

  const categories = ["All", "Chicken", "Mutton", "Seafood", "Egg", "Fast Food"];

  const filteredItems = foodItems.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category)
    );
  });

  return (
    <div className="nonveg-page">

      <ToastContainer position="top-right" autoClose={5000} />

      <h1>Our Non-Veg Menu</h1>
      <p>Choose Your Favourite Food</p>

      <div className="nonveg-categories">
        {categories.map((item) => (
          <button
            onClick={() => setCategory(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="nonveg-container">

        {filteredItems.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.category}</p>

            <h4>₹{item.price}</h4>

            <button
              onClick={() => {
                dispatch(addToCart(item));
                toast.success(item.name + " added to cart successfully!");
              }}
            >
              Add To Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NonVeg;
