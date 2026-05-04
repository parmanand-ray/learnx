import React, { useState } from "react";
import logo from "../assets/logo.png";
import { FaRegEye } from "react-icons/fa";
import { IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUserData } from "../features/userSlice";
const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPasswordValue] = useState("");
  const [role, setRole] = useState("student");
  const [pass, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    setLoading(true);
    try {
      e.preventDefault();
      const result = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/signup`,
        {
          name,
          email,
          password,
          role,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      setLoading(false);
      navigate("/");
      toast.success("Registration successful!");
    } catch (error) {
      console.error(
        "Registration failed:",
        error.response?.data || error.message,
      );
      setLoading(false);
      toast.error(`${error.response?.data.message || error.message}`);
    }
  };
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f5f5f5] via-[#eeeeee] to-[#d9d9d9] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl min-h-[620px] bg-white rounded-[28px] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#2e0ee7cc] px-6 sm:px-10 md:px-12 py-10 flex flex-col justify-center relative overflow-hidden"
        >
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-28 -right-20 w-72 h-72 bg-black/10 rounded-full"></div>

          <div className="relative z-10 max-w-md w-full mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Create Account
              </h1>
              <p className="text-white/80 mt-2">
                Start your learning journey with us today.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="mt-2 w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-black transition"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="mt-2 w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-black transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="relative">
                <label className="text-white text-sm font-medium">
                  Password
                </label>
                <input
                  type={pass}
                  placeholder="Create password"
                  className="mt-2 w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-black transition"
                  value={password}
                  onChange={(e) => setPasswordValue(e.target.value)}
                />
                {pass === "password" ? (
                  <IoMdEyeOff
                    onClick={() => setPassword("text")}
                    className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[15%]"
                  />
                ) : (
                  <FaRegEye
                    onClick={() => setPassword("password")}
                    className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[15%]"
                  />
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                className={`py-2.5 rounded-xl border-2 border-white  font-medium hover:bg-white hover:text-[#e30e0d] transition ${role === "student" ? "bg-white text-[#e30e0d]" : "text-white"}`}
                onClick={() => setRole("student")}
              >
                Student
              </button>
              <button
                type="button"
                className={`py-2.5 rounded-xl border-2 border-white  font-medium hover:bg-white hover:text-[#e30e0d] transition ${role === "educator" ? "bg-white text-[#e30e0d]" : "text-white"}`}
                onClick={() => setRole("educator")}
              >
                Educator
              </button>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="mt-6 w-full py-3.5 rounded-xl bg-black text-white font-semibold hover:bg-gray-900 transition shadow-lg"
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Signup"}
            </button>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-white/40"></div>
              <span className="text-sm text-white/80">or continue with</span>
              <div className="flex-1 h-px bg-white/40"></div>
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-gray-800 font-semibold hover:bg-gray-100 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Google
            </button>

            <p className="text-center text-white/80 text-sm mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-white font-semibold cursor-pointer underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </form>

        {/* Right Branding */}
        <div className="hidden md:flex bg-[#fafafa] items-center justify-center px-10 relative">
          <div className="absolute top-8 right-8 w-20 h-20 bg-red-100 rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-28 h-28 bg-red-50 rounded-full"></div>

          <div className="relative z-10 text-center">
            <div className="bg-white rounded-3xl shadow-xl p-10">
              <img
                src={logo}
                alt="logo"
                className="mx-auto mb-8 max-w-[220px]"
              />

              <h2 className="text-4xl font-bold text-gray-900">Welcome Back</h2>

              <p className="text-gray-500 mt-4 leading-relaxed">
                Join our platform and explore smarter ways to learn, build, and
                grow your skills.
              </p>

              <div className="mt-8 flex items-center justify-center text-2xl font-semibold">
                <span>Learn</span>
                <span className="text-red-600 mx-1">.</span>
                <span>Build</span>
                <span className="text-red-600 mx-1">.</span>
                <span>Grow</span>
                <span className="text-red-600 mx-1">.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
