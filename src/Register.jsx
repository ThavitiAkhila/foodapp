import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const { register, handleSubmit, reset } = useForm();//register is used to combine all user registaions into single object
//handlesubmit used to check the vlidation and restrict the unwanted  submissions
//reset used to reset 
  let navigate = useNavigate(); //move form one page to another

  let registerLogics = (userdata) => {
    
    let users = JSON.parse(localStorage.getItem("users")) || [];//here parse is used to conver json to js

   
    users.push(userdata);//push the data to userdata

   
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!"); //convert js to json
    navigate("/login");//navigate too login page
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(registerLogics)}> 
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}//onsubmit data into server and here spread operator is used 
        />
        <br></br>

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>

        <button type="submit"> Register </button>
      </form>
    </>
    
  );
}

export default Register;
