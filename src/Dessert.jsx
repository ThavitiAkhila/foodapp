
import React from "react";
import "./Dessert.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Dessert() {

  const dispatch = useDispatch(); //dispatch is used to update the items in the cart

  const foodItems = [
    {
      id: 101,
      name: "Chocolate Cake",
      price: 120,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
    },
    {
      id: 102,
      name: "Ice Cream",
      price: 80,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400"
    },
    {
      id: 104,
      name: "Brownie",
      price: 100,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400"
    },
    {
      id: 105,
      name: "Cheesecake",
      price: 150,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400"
    },
    {
      id: 106,
      name: "Donut",
      price: 70,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400"
    },
    {
      id: 107,
      name: "Cupcake",
      price: 90,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400"
    },
    {
      id: 109,
      name: "Waffle",
      price: 110,
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400"
    },
    {
      id: 110,
      name: "Pancakes",
      price: 130,
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400"
    },
    {
      id: 111,
      name: "Tiramisu",
      price: 180,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400"
    },
    {
      id: 112,
      name: "Fruit Salad",
      price: 90,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400"
    },
    {
      id: 113,
      name: "Macarons",
      price: 140,
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400"
    },
    {
      id: 117,
      name: "Kulfi",
      price: 60,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400"
    },
    {
      id: 118,
      name: "Churros",
      price: 100,
      image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=400"
    },
    {
      id: 119,
      name: "Pudding",
      price: 90,
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400"
    },
    {
      id: 120,
      name: "Red Velvet Cake",
      price: 170,
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400"
    }
  ];

  return (
    <div className="dessert-page">

      <ToastContainer position="top-right" autoClose={5000} />{/*toastcontainer is used to display the pop up messgaes */}

      <h1>Our Dessert Menu</h1>
      <p>Enjoy Your Favourite Desserts</p>

      <div className="dessert-container">

        {foodItems.map((item) => (

          <div className="dessert-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <h4>₹{item.price}</h4>

            <button
              onClick={() => {
                dispatch(addToCart(item));
                toast.success(item.name + " added to cart successfully!");
              }}
            >
              Add to Cart
            </button>{/*here when user click on buttton onclik evet is triggered using dispatch hook and addthe item into cart*/}

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dessert; //export the desser then only coponents can import and use it