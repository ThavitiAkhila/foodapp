
import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {  
 
  return (
    <div className="about-page">

      <h1>About Foodie Hub</h1>

      <img
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
        alt="Food"
      /> {/*used to display the image on the screen */}

      <h2>Welcome to Foodie Hub!</h2>

      <p>
        Foodie Hub is an online food ordering website.
        We provide delicious vegetarian and non-vegetarian
        food to our customers.
      </p>

      <p>
        Our aim is to provide fresh food, good quality
        and fast delivery. We make ordering food easy
        and convenient.
      </p>

      <h2>Why Choose Us?</h2>

      <div className="about-container">

        <div className="about-card"> {/*div is a main class container*/}
          <h3>🥗 Fresh Food</h3> {/*here h is used for headings and p is for paragraphs */}
          <p>We provide fresh and tasty food.</p>
        </div>

        <div className="about-card">
          <h3>⚡ Fast Delivery</h3>
          <p>We deliver food quickly to your home.</p>
        </div>

        <div className="about-card">
          <h3>👨‍🍳 Quality Food</h3>
          <p>We provide good quality food.</p>
        </div>

        <div className="about-card">
          <h3>❤️ Customer Satisfaction</h3>
          <p>Customer happiness is our priority.</p>
        </div>

      </div>

      <h2>Our Mission</h2>

      <p>
        Our mission is to provide delicious food
        with good quality and fast delivery.
      </p>

      <h2>Our Vision</h2>

      <p>
        Our vision is to become a trusted online
        food ordering website.
      </p>

      <Link to="/veg" className="about-btn">
        Explore Our Food
      </Link> {/*used to navigate */}

    </div>
  );
}

export default AboutUs;
