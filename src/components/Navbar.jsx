import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isLogin, setIsLogin] = useState(false);  
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsLogin(true);
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLogin(false);
    navigate("/login");
  };


  return (
    <section>
      <div className="flex justify-between items-center bg-gray-800 p-4 text-white">
        <a href="#" className="text-2xl font-semibold">
          Logo
        </a>
        <div className="space-x-4">
          {isLogin ? (
            <>
              <Link to="/home" className="hover:text-gray-300">
                Home
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded-md hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>              
            </>
          ) : (
            <Link to="/login" className="hover:text-gray-300">
              Login
            </Link>
          )}
        </div>
        
      </div>
    </section>
  );
};

export default Navbar;
