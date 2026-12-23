
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {   //here home is a reusable component
  const navigate = useNavigate(); //navigate is used to move form one page to another page.

  const [search, setSearch] = useState(""); //here two variables are taken search is used to search for element and setsearch means find for particular element intially empty
  //usestate is used to update the ui
  const [filter, setFilter] = useState("All"); //here 2 variables are taken here filter is used to filter the element ,setfilter means filter the particular element.


  const foods = [ //some food items are taken
    {
      id: 1,
      name: "Chicken Biryani",
      category: "Non-Veg",
      price: 220,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
      id: 2,
      name: "Paneer Butter Masala",
      category: "Veg",
      price: 190,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },
    {
      id: 3,
      name: "Pizza",
      category: "Veg",
      price: 249,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
    },
    {
      id: 4,
      name: "Chicken Burger",
      category: "Non-Veg",
      price: 159,
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
    },
    {
      id: 5,
      name: "Masala Dosa",
      category: "Veg",
      price: 99,
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
    },
    {
      id: 6,
      name: "Chicken Tikka",
      category: "Non-Veg",
      price: 210,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    }
  ];

  const filteredFoods = foods.filter((food) => {  //here filter is used to filter the food from foods
    return ( // return used to display the context whatever present inside it
      food.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || food.category === filter) // includes used to check the item present in the food items and retuen if present.
    );
  });

  return (
    <div className="home"> 
      {/* Banner */} 
      <section className="banner">
        <div>
          <h1>Good Food. Good Mood!</h1>
          <p>Enjoy delicious food delivered to your doorstep.</p>
          <button onClick={() => navigate("/veg")}>
            Explore Menu
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
          alt="Food"
        />
      </section>

      {/* Categories */}
      <section className="section">
        <h2>Food Categories</h2>

        <div className="category-grid">
          <div onClick={() => navigate("/veg")}>🥗 <h3>Veg</h3></div>
          <div onClick={() => navigate("/nonveg")}>🍗 <h3>Non-Veg</h3></div>
          <div onClick={() => navigate("/pickles")}>🥗<h3>Pickles</h3></div>
          <div onClick={() => navigate("/dessert")}>🍰<h3>Dessert</h3></div>
        </div>
      </section>

      {/* Offers */}
      <section className="offer">
        <h2>Special Offer - 30% OFF!</h2>
        <p>Order your favourite food today.</p>
        <button onClick={() => navigate("/veg")}>Order Now</button>
      </section>



      {/* Why Choose Us */}
      <section className="section">
        <h2>Why Choose Us?</h2>

        <div className="category-grid">
          <div>🚀 <h3>Fast Delivery</h3></div>
          <div>🥬 <h3>Fresh Food</h3></div>
          <div>💰 <h3>Best Prices</h3></div>
          <div>❤️ <h3>Quality Food</h3></div>
        </div>
      </section>

    </div> // div is a main class container.
  );
}

export default Home;  //here export the home then only another component can be import and access it 
