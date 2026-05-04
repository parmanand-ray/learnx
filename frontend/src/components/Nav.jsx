import React, { useState } from "react";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { BiSolidLogInCircle } from "react-icons/bi";
import logo from "../assets/logo.png";
import { RiLogoutCircleRFill } from "react-icons/ri";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state) => state.user);
  console.log(user);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-orange-400 text-white text-center py-2 text-sm font-medium">
        Exclusive Price Drop! Hurry, Offer Ends Soon!
      </div>

      {/* Nav */}
      <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold flex items-center gap-0">
          <img src={logo} alt="Logo" className="w-25 h-15" />
          Learn<span className="text-2xl text-red-600">X</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="hover:text-purple-500">
            Home
          </a>
          <a href="#" className="hover:text-purple-500">
            Services
          </a>
          <a href="#" className="hover:text-purple-500">
            Portfolio
          </a>
          <a href="#" className="hover:text-purple-500">
            Pricing
          </a>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <img
                src={user?.avatar || "https://i.pravatar.cc/40"}
                alt="profile"
                className="w-10 h-10 rounded-full border"
              />
              <button className="px-4 py-2 border rounded-full hover:bg-gray-300 flex items-center gap-2 whitespace-nowrap  cursor-pointer">
                Dashboard <BiSolidLogInCircle size={22} className="" />
              </button>
              <button className="px-2 py-2 border  border-red-600 rounded-full  hover:bg-red-500 flex items-center gap-2 whitespace-nowrap  text-red-500 hover:text-white cursor-pointer">
                <RiLogoutCircleRFill size={22} />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border rounded-full  flex items-center gap-2 whitespace-nowrap text-[#b253f8] hover:text-[#fd8839] cursor-pointer"
              >
                Get Started <BiSolidLogInCircle size={22} className="" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-xl">
          {isOpen ? (
            <FaTimes onClick={() => setIsOpen(false)} />
          ) : (
            <FaBars onClick={() => setIsOpen(true)} />
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 py-4 space-y-4 shadow-md">
          <a href="#" className="block">
            Home
          </a>
          <a href="#" className="block">
            Services
          </a>
          <a href="#" className="block">
            Portfolio
          </a>
          <a href="#" className="block">
            Pricing
          </a>

          {user ? (
            <div className="flex items-center gap-2">
              <FaUserCircle size={24} />
              <span>Profile</span>
            </div>
          ) : (
            <>
              <button className="w-full py-2 border rounded-full">Login</button>
              <button className="w-full py-2 bg-black text-white rounded-full">
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Nav;
