
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const foods = [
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

  const filteredFoods = foods.filter((food) => {
    return (
      food.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || food.category === filter)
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
          <div onClick={() => navigate("/veg")}>🍕 <h3>Pizza</h3></div>
          <div onClick={() => navigate("/nonveg")}>🍔 <h3>Burgers</h3></div>
        </div>
      </section>

      {/* Offers */}
      <section className="offer">
        <h2>Special Offer - 30% OFF!</h2>
        <p>Order your favourite food today.</p>
        <button onClick={() => navigate("/veg")}>Order Now</button>
      </section>

      {/* Popular Food */}
      <section className="section">
        <h2>Popular Foods</h2>

        <div className="filters">
          <button onClick={() => setFilter("All")}>All</button>
          <button onClick={() => setFilter("Veg")}>Veg</button>
          <button onClick={() => setFilter("Non-Veg")}>Non-Veg</button>
        </div>

        <div className="food-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div className="food-card" key={food.id}>
                <img src={food.image} alt={food.name} />

                <h3>{food.name}</h3>
                <p>{food.category}</p>
                <h4>₹{food.price}</h4>

                <button
                  onClick={() =>
                    navigate(food.category === "Veg" ? "/veg" : "/nonveg")
                  }
                >
                  Order Now
                </button>
              </div>
            ))
          ) : (
            <p>No food found!</p>
          )}
        </div>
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

    </div>
  );
}

export default Home;
