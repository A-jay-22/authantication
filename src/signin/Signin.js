import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Signin = () => {

  const navigate = useNavigate();
  const GoToHome = () => {
    navigate("/home");
  };

  
    const [formData, setFormData] = useState({
      email: "",
      password: ""
    });
  
  const handleChange = (evant)=>{
    const {name, value} = evant.target;
    setFormData((prev)=> ({
      ...prev,
      [name]: value,
    }))
  }


  const handleSubmit = (event)=> {
    event.preventDefault();
    // Handle form submission logic here
      
    //to get a registered users
    const user = JSON.parse(localStorage.getItem("users")) || [];

    const existUsers = user.find(
      (u)=> u.email === formData.email && 
            u.password === formData.password
    );

    if(existUsers){
      // User exists, proceed with sign-in
      localStorage.setItem("LoggedInUsers", 
        JSON.stringify(existUsers));
      toast.success("Logged in successfully");
        GoToHome();
    }else{
      // User does not exist, show error message
      toast.error("Invalid email or password. Please try again.")
    }

    setFormData({
      email: "",
      password: ""
    });

  }

  return (
    <div>
      <div className="signin-container flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Sign In</h1>
        <form className="signin-form bg-white p-8 rounded-lg shadow-md w-full max-w-sm" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
              required

              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              required
              onChange={handleChange}
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              required
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-content-center gap-5">
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded "
            // onClick={GoToHome}
          >
            {" "}
            Sign In
          </button>
          <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded "
          >
            <Link to='/signup'>
            Register
            </Link>
          </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signin;
