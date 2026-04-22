import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { useState } from "react";

const Signup = () => {

const navigate=useNavigate()

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[name,setName]=useState("");

const handleSignup = async (e) => {
  e.preventDefault();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name, // store name
      },
    },
  });

  if (error) {
    alert(error.message);
  } else {
     navigate('/');
   }
};

  return (
    <div className="min-h-screen flex bg-[#020617] text-white overflow-hidden">
      
      {/* LEFT SIDE (FORM) */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-8 relative">
        
        {/* Glow */}
        <div className="absolute top-0 left-1/2 w-[400px] h-[200px] 
                        bg-indigo-500/10 blur-[120px] -translate-x-1/2"></div>

        {/* Gradient Border Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md p-[2px] rounded-2xl 
                     bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent"
        >
          
          {/* Inner Card */}
          <div className="bg-[#020617] border border-white/10 
                          rounded-2xl p-8 backdrop-blur-xl shadow-xl">

            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-lg 
                              bg-gradient-to-r from-blue-600 to-indigo-600 
                              flex items-center justify-center font-bold">
                P
              </div>
              <span className="text-lg font-semibold">PDF AI</span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-bold mb-2">
              Create Account
            </h2>

            <p className="text-gray-400 text-sm mb-6">
              Start chatting with your PDFs instantly
            </p>

            {/* Form */}
            <form  onSubmit={handleSignup} className="space-y-4">
              
              {/* Full Name */}
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e)=>{
                    setName(e.target.value);
                }}
                className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 
                           focus:border-blue-500 outline-none text-sm text-white placeholder-gray-400"
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 
                           focus:border-blue-500 outline-none text-sm text-white placeholder-gray-400"
              />

              {/* Password */}
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 
                           focus:border-blue-500 outline-none text-sm text-white placeholder-gray-400"
              />

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-2 rounded-lg font-medium 
                           bg-gradient-to-r from-blue-600 to-indigo-600
                           hover:from-blue-500 hover:to-indigo-500
                           transition shadow-lg shadow-blue-600/20"
                           
              >
                Sign Up
              </motion.button>

            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-[1px] bg-white/10"></div>
              <span className="text-xs text-gray-400">OR</span>
              <div className="flex-1 h-[1px] bg-white/10"></div>
            </div>

            {/* Google Signup */}
            <button className="w-full py-2 rounded-lg 
                               bg-white/5 border border-white/10 
                               hover:bg-white/10 transition text-sm">
              Continue with Google
            </button>

            {/* Login Link */}
            <p className="text-gray-400 text-sm mt-6">
              Already have an account?{" "}
              <span className="text-blue-400 hover:underline cursor-pointer">
               <Link to={'/login'} >login</Link>
              </span>
            </p>

          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE (IMAGE SAME AS LOGIN) */}
      <div className="hidden md:flex w-1/2 items-center justify-center relative">
        
        {/* Glow */}
        <div className="absolute w-[500px] h-[500px] 
                        bg-indigo-500/10 blur-[120px]"></div>

        {/* Gradient Border */}
        <div className="relative w-[80%] p-[2px] rounded-3xl 
                        bg-gradient-to-br from-blue-500/40 via-indigo-500/20 to-transparent">
          
          {/* Image Container */}
          <div className="relative rounded-3xl overflow-hidden border border-white/10">
            
            <img
              src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop"
              alt="AI visual"
              className="w-full h-[500px] object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t 
                            from-[#020617] via-[#020617]/40 to-transparent"></div>

            {/* Text */}
            <div className="absolute bottom-6 left-6 right-6">
              
              <h3 className="text-xl font-semibold">
                Smarter Way to Read Documents
              </h3>

              <p className="text-sm text-gray-300 mt-2">
                Ask questions, get answers, and save hours of reading.
              </p>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Signup;