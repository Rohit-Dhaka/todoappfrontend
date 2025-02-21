import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  }, []); 

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLogin(false);
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800">
      <div className="max-w-[1140px] mx-auto px-[16px]">
        <div className="flex justify-between items-center p-4 text-white">
          <a href="/" className="text-2xl font-semibold">
            To Do App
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
              <Link 
              to="/login" 
              className="bg-white px-4 py-2 rounded-[50px]  font-semibold hover:bg-gray-900 hover:text-white text-gray-900 transition duration-300"
            >
              Login
            </Link>
            
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
