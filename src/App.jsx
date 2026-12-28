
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
import Register from "./Register";
import Login from "./Login";

function App() { //app is a component 

  const cartItems = useSelector( // use selector used to access the items from the cart,if there is no element means cart is intially empty
    (state) => state.cart || []
  );
  let user = JSON.parse(localStorage.getItem("loggedInUser")); //here parse used to json to js beacuse it undersatamd the js only

  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }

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

            <Link to="/register">Register</Link>


            {user ? (
              <>
                <span>Welcome {user.email.substring(0,user.email.indexOf("@"))}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <Link to="/login" className="nav-link">
              <span>Login</span>
            </Link>
            )}

            
            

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

            <Route path="/register" element={<Register />} />

            <Route path="/login" element={<Login />} />

            

            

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
