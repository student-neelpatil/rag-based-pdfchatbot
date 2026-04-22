import { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const UpdatePassword = () => {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Password updated successfully!");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white px-6">
      
      {/* Glow */}
      <div className="absolute w-[400px] h-[200px] 
                      bg-indigo-500/10 blur-[120px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-[2px] rounded-2xl 
                   bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent"
      >
        
        <div className="bg-[#020617] border border-white/10 
                        rounded-2xl p-8 backdrop-blur-xl shadow-xl">

          {/* Heading */}
          <h2 className="text-2xl font-bold mb-2">
            Set New Password
          </h2>

          <p className="text-gray-400 text-sm mb-6">
            Enter a new password for your account
          </p>

          {/* Form */}
          <form onSubmit={handleUpdate} className="space-y-4">

            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 
                         focus:border-blue-500 outline-none text-sm"
            />

            <button
              type="submit"
              className="w-full py-2 rounded-lg font-medium 
                         bg-gradient-to-r from-blue-600 to-indigo-600
                         hover:from-blue-500 hover:to-indigo-500 transition"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

          </form>

          {/* Back to login */}
          <p className="text-gray-400 text-sm mt-6 text-center">
            Remember your password?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-400 hover:underline cursor-pointer"
            >
              Login
            </span>
          </p>

        </div>
      </motion.div>
    </div>
  );
};

export default UpdatePassword;