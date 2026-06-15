import React from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate()
  const handleLogOut =()=>{
    const local = localStorage.removeItem("users")
    console.log(local)
    toast.success("Log Out Successfully")
    navigate("/")
  }

  return (
    <div>
      <header>
        <nav className="navbar bg-gray-800 flex justify-between items-center text-white pl-4 pr-4 py-2">
          <div className="nav-container flex space-x-4 align-items-center justify-between bg-gray-800 text-white">
            <div className="logo"><img src="https://www.pngplay.com/wp-content/uploads/13/Freepnglogos-Free-PNG.png" className="w-12"></img></div>
            <div>
              <ul className="nav-links flex justify-center ml-36 gap-5 text-lg">
                <li>
                  <Link> Home</Link>
                </li>
                <li>
                  <Link>About</Link>
                  
                </li>
                <li>
                  <Link>Contact</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="nav-buttons">
            <button className="login-btn bg-green-500  hover:bg-green-700 text-white font-bold py-2 px-4 rounded m-2">
              <Link to="/">Login</Link>
            </button>
            <button className="signup-btn bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-2">
              <Link to="/signup">Sign Up</Link>
            </button>
            <button className="login-btn bg-red-500  hover:bg-red-700 text-white font-bold py-2 px-4 rounded m-2" onClick={handleLogOut}>
             log out
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
