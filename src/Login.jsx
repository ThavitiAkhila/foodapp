import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  let { register, handleSubmit, reset } = useForm(); //register is used to combine all user registaions into single object
//handlesubmit used to check the vlidation and restrict the unwanted  submissions
//reset used to reset 
  let navigate = useNavigate();

  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || []; //here parse is used to conver json to js

    // Check the login data present in registered users or not
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password, //here checking and removing from local storage
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser)); //used to conver js to json
      navigate("/veg");

      // Refresh page
      window.location.reload();
    } else {
      alert("login Faillllll Please wake up check code"); //if the dtails not there get errors
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit(loginLogics)}> 
        <input
          type="email" //onsubmit is used to submit the data to server
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })} //spread operator is used to alborate
        />

        <button type="submit">Login</button> 
      </form>
    </>
  );
}

export default Login;