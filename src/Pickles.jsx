
import React from "react";
import "./Pickles.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Pickles() {

  const dispatch = useDispatch(); //dispatch used to update the cart itmes

  const foodItems = [
    {
      id: 1,
      name: "Mango Pickle",
      price: 100,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_traditional_mango_pickle.jpg?width=400"
    },
    {
      id: 2,
      name: "Gongura Pickle",
      price: 120,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gongura_Pickle.jpg?width=400"
    },
    {
      id: 3,
      name: "Amla Pickle",
      price: 100,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Amla_pickle.jpg?width=400"
    },
    {
      id: 4,
      name: "Beetroot Pickle",
      price: 110,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Beetroot_Pickle.JPG?width=400"
    },
    {
      id: 5,
      name: "Carrot Pickle",
      price: 100,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Carrot_Pickle_Recipe_By_Sonia_Goyal.jpg?width=400"
    },
    {
      id: 6,
      name: "Ginger Pickle",
      price: 110,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ginger_Pickle_The_Grand_Sweets_And_Snacks.jpg?width=400"
    },
    {
      id: 7,
      name: "Mixed Vegetable Pickle",
      price: 140,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mix_vegetable_pickle1-Satara-Maharashtra.jpg?width=400"
    },
    {
      id: 8,
      name: "Mixed Pickled Vegetables",
      price: 130,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pickled_Vegetables.JPG?width=400"
    },
    {
      id: 9,
      name: "Homemade Lemon Pickle",
      price: 100,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lemon_pickle_in_a_plate1-Focus.jpg?width=400"
    },
    {
      id: 10,
      name: "Garlic Pickle",
      price: 130,
      image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400"
    },
  ];

  return (
    <div className="pickles-page">

      <ToastContainer position="top-right" autoClose={5000} />{/*toastcontainer is used to display the pop up messgaes */}

      <h1>Our Pickles Menu</h1>
      <p>Enjoy Traditional and Spicy Pickles</p>

      <div className="pickles-container">

        {foodItems.map((item) => (

          <div className="pickles-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <h4>₹{item.price}</h4>

            <button
              onClick={() => {
                dispatch(addToCart(item));
                toast.success(item.name + " added to cart successfully!");// here when user click on buttton onclik evet is triggered using dispatch hook and addthe item into cart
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

export default Pickles;
