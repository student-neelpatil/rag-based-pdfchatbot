import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setName(data.user?.user_metadata?.full_name || "");
    });
  }, []);

  const handleUpdate = async () => {
    await supabase.auth.updateUser({
      data: { full_name: name },
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-28 relative">
      
      {/* Glow */}
      <div className="absolute left-1/2 top-0 w-[600px] h-[200px] 
                      bg-indigo-500/10 blur-[120px] -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <button
            onClick={() => navigate("/")}
            className="text-gray-400 hover:text-white text-sm"
          >
            ← Back
          </button>

          <h1 className="text-3xl font-bold">Profile</h1>
        </div>

        {/* PROFILE HERO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-[1px] rounded-2xl 
                     bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent"
        >
          <div className="bg-[#020617] border border-white/10 
                          rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6">

            {/* Avatar */}
            <div className="w-24 h-24 rounded-full 
                            bg-gradient-to-r from-blue-600 to-indigo-600 
                            flex items-center justify-center text-3xl font-bold shadow-xl">
              {user?.user_metadata?.full_name?.[0] || "U"}
            </div>

            {/* Info */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold">
                {user?.user_metadata?.full_name || "User"}
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                {user?.email}
              </p>

              <span className="inline-block mt-3 px-3 py-1 text-xs 
                               bg-blue-600/20 text-blue-400 rounded-full">
                Active User
              </span>
            </div>

          </div>
        </motion.div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {["Documents", "Queries", "Plan"].map((item, i) => (
            <div key={i} className="p-[1px] rounded-xl bg-gradient-to-b from-white/10 to-transparent">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 text-center">
                <p className="text-2xl font-bold">--</p>
                <p className="text-gray-400 text-sm mt-1">{item}</p>
              </div>
            </div>
          ))}
        </div>

        {/* SETTINGS */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">

          {/* Account */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="bg-[#020617] border border-white/10 rounded-2xl p-6">
              
              <h3 className="text-lg font-semibold mb-6">
                Account Details
              </h3>

              <div className="space-y-4">

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 
                             focus:border-blue-500 outline-none"
                />

                <input
                  value={user?.email || ""}
                  disabled
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 
                             text-gray-400"
                />

                <button
                  onClick={handleUpdate}
                  className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600"
                >
                  Save Changes
                </button>

              </div>

            </div>
          </div>

          {/* Activity / Info */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="bg-[#020617] border border-white/10 rounded-2xl p-6">
              
              <h3 className="text-lg font-semibold mb-4">
                Activity
              </h3>

              <p className="text-gray-400 text-sm">
                Your recent activity and usage will appear here.
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;