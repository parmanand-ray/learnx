import React from "react";
import logo from "../assets/logo.png";
const SignUp = () => {
  return (
    <div className="bg-[#dddbdb] w-[100vw] h-[100vh] flex items-center justify-center">
      <form
        className="w-[90%] md:w-200 h-160 bg-[#e30e0d] shadow-xl rounded-2xl flex"
        action=""
      >
        {/* left */}
        <div className="md:w-[50%] w-[100%] h-[100%] flex flex-col items-center justify-center gap-3  ">
          <div className="">
            <div className="w-full max-w-md mx-auto space-y-6">
              {/* Heading */}
              <div className="text-center space-y-1">
                <h1 className="text-3xl md:text-4xl font-bold text-black">
                  Let’s Get Started
                </h1>
                <h2 className="text-white/80 text-lg md:text-xl font-medium">
                  Create your account
                </h2>
              </div>

              {/* Name */}
              <div className=" mt-0">
                <label
                  htmlFor="name"
                  className="text-white text-sm font-medium "
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 rounded-md bg-white text-gray-900 placeholder-gray-400 
      focus:outline-none focus:ring-2 focus:ring-black transition mb-1"
                />
              </div>

              {/* Email */}
              <div className="mt-0">
                <label
                  htmlFor="email"
                  className="text-white text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 rounded-md bg-white text-gray-900 placeholder-gray-400 
      focus:outline-none focus:ring-2 focus:ring-black transition mb-1"
                />
              </div>

              {/* Password */}
              <div className="mt-0">
                <label
                  htmlFor="password"
                  className="text-white text-sm font-medium"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-2  rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black transition mb-1"
                />
              </div>
              <div className="flex md:w-[50%] w-[70%] items-center justify-between">
                <span className="px-[10px] py-[5px] border-[2px] border-[#e7e6e6] rounded-xl  hover:border-black">
                  Student
                </span>
                &nbsp; &nbsp; &nbsp;
                <span className="px-[10px] py-[5px] border-[2px] border-[#e7e6e6] rounded-xl cursor-pointer hover:border-black">
                  Educator
                </span>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-md bg-black text-white font-semibold tracking-wide hover:bg-gray-900 transition duration-200 mb-1 not-first:"
              >
                Create Account
              </button>
              <div className="w-[80%] flex items-center gap-3 mx-8 mb-1">
                <div className="flex-1 h-[1px] bg-gray-300"></div>

                <span className="text-sm text-gray-200 whitespace-nowrap">
                  or continue
                </span>

                <div className="flex-1 h-[1px] bg-gray-300"></div>
              </div>
              <button className="w-[80%] flex items-center justify-center gap-3 py-2.5 rounded-md bg-white text-gray-800 font-medium border border-gray-300 hover:bg-gray-100 transition mx-8 mt-2">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>
            </div>
          </div>
        </div>
        {/* right */}
        <div className="w-[50%] h-[100%] rounded-r-2xl bg-white md:flex items-center justify-center flex-col hidden">
          <img src={logo} alt="logo" className="" />
          <span className="flex items-center justify-center text-2xl md:text-3xl font-semibold">
            <span>Learn</span>
            <span className="text-red-600 mx-1 leading-none">.</span>
            <span>Build</span>
            <span className="text-red-600 mx-1 leading-none">.</span>
            <span>Grow</span>
            <span className="text-red-600 mx-1 leading-none">.</span>
          </span>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
