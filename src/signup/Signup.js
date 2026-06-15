import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast"

const Signup = () => {

  const navigate = useNavigate();
  const GoToHome = () => {
    navigate("/home");
  }

   
  const [signUp, setSignUp] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSignUp((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Password validation
    if (signUp.password !== signUp.confirmPassword) {
      // alert("Passwords do not match");
      toast.error("Passwords do not match")
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const existingUser = users.find(
      (user) => user.email === signUp.email
    );
    

    if (existingUser) {
      // alert("Email already registered");
      toast.error("Email already registered");
      return;
    }
    


    // Create new user object
    const newUser = {
      name: signUp.name,
      email: signUp.email,
      password: signUp.password,
    };

    

    // Save user
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // alert("Sign Up Successful!");
    toast.success("sign up successfull")
    

    // Reset form
    setSignUp({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };


  
  return (
    <div>
      <div className="signup-container flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Sign Up</h1>
        <form className="signup-form bg-white p-8 rounded-lg shadow-md w-full max-w-sm" onSubmit={handleSubmit}>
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
              value={signUp.name}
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
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              required
              value={signUp.email}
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
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              required
              value={signUp.password}
              onChange={handleChange}
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="confirm password"
              className="block text-gray-700 text-sm font-bold mb-2"
              
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="confirm your password"
              required
              value={signUp.confirmPassword}
              onChange={handleChange}
            />
          </div>
         
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={GoToHome}
          >
            {" "}
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
