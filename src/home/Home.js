import React from "react";
import Navbar from "../navbar/Navbar";


const Home = () => {
    
  return (
    
<>
<Navbar/>
    <div className="home-container px-4 py-8 bg-blue-100">
      <h1 className="text-3xl font-bold text-center mt-10">
        Welcome to the Home Page
      </h1>
      <p className="text-center mt-4 text-lg">
        This is the home page of our authentication app. Please login or sign up
        to access more features.
      </p>
      <div className="features mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        <div>
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2VzfGVufDB8fDB8fHww&w=1000&q=80"
            alt="Home Image"
            className="w-full h-auto mt-10 rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-center mt-10 font-sans">
            Explore Our Features
          </h2>
          <p className="text-center mt-4 text-lg ">
            Our authentication app offers a variety of features to help you
            manage your account and stay secure. Explore our features and enjoy
            a seamless experience. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>
        </div>
      </div>
      {/* CARD */}
      <div className="features mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="card bg-slate-200 rounded-lg shadow-lg overflow-hidden">
          <div>
            <img
              src="https://wallpapercave.com/wp/wp3251792.jpg"
              alt="Feature Image"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-center mt-10">
              Stay Connected
            </h2>
            <p className="text-center mt-4 text-lg">
              Stay connected with us for updates and new features. Follow us on
              social media and subscribe to our newsletter to stay informed.
            </p>
          </div>
        </div>
        <div className="card bg-slate-200 rounded-lg shadow-lg overflow-hidden">
          <div>
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.LIZWEWSuLdVUdYQuc08Z7wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Feature Image"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-center mt-10">
              Stay Connected
            </h2>
            <p className="text-center mt-4 text-lg">
              Stay connected with us for updates and new features. Follow us on
              social media and subscribe to our newsletter to stay informed.
            </p>
          </div>
        </div>
        <div className="card bg-slate-200 rounded-lg shadow-lg overflow-hidden">
          <div>
            <img
              src="https://images.hdqwalls.com/wallpapers/landscape-alpine-mountains-landscape-5k-1k.jpg"
              alt="Feature Image"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-center mt-10">
              Stay Connected
            </h2>
            <p className="text-center mt-4 text-lg">
              Stay connected with us for updates and new features. Follow us on
              social media and subscribe to our newsletter to stay informed.
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Home;
