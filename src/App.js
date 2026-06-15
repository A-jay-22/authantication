import React from "react";
import Home from "./home/Home";
import Signin from "./signin/Signin";
import Signup from "./signup/Signup";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <div>
      

      <Toaster position="top-center" />
    
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        
      </Routes>
      

    </div>
  );
};

export default App;
