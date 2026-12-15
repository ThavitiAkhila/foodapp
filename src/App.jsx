
import React from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";
import Dessert from "./Dessert";
import Pickles from "./Pickles";

function App() {

  const cartItems = useSelector(
    (state) => state.cart || []
  );

  return (
    <BrowserRouter>

      <div className="app">

        {/* Navbar */}
        <nav className="navbar">

          <Link to="/home" className="logo">
            🍽️ A1Kitchens
          </Link>

          <div className="nav-links">

            <Link to="/home">Home</Link>

            <Link to="/veg">Veg</Link>

            <Link to="/nonveg">Non-Veg</Link>

            <Link to="/pickles">Pickles</Link>

            <Link to="dessert">Dessert</Link>

            <Link to="/aboutus">About Us</Link>
            
            

            <Link to="/cart">
              Cart ({cartItems.length})
            </Link>

          </div>

        </nav>

        {/* Main Pages */}
        <div className="main">

          <Routes>

            {/* Default Home Page */}
            <Route path="/" element={<Home />} />

            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<NonVeg />} />

            <Route path="/pickles" element={<Pickles />} />

            <Route path="/dessert" element={<Dessert/>} />

            <Route path="/aboutus" element={<AboutUs />} />

            <Route path="/cart" element={<Cart />} />

            

            {/* Redirect unknown URLs */}
            <Route path="*" element={<Navigate to="/home" replace />} />

          </Routes>

        </div>

        {/* Footer */}
        <footer className="footer">

          <h3>🍽️ A1Kitchens</h3>

          <p>Delicious Food, Happy Moments!</p>

          <p>© 2026 A1Kitchens. All Rights Reserved.</p>

        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;
