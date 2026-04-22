import { useState, useRef, useEffect } from "react";
import { supabase } from "../supabase";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ProfileDropdown = ({ user }) => {

  const navigate=useNavigate();  
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // 🔥 Close when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔥 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      
      {/* Avatar */}
      <div
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full 
                   bg-gradient-to-r from-blue-600 to-indigo-600 
                   flex items-center justify-center 
                   cursor-pointer font-semibold shadow-lg"
      >
        {user?.user_metadata?.full_name?.[0] || "U"}
      </div>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-4 w-64 p-[1px] rounded-2xl 
                       bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent z-50"
          >
            
            <div className="bg-[#020617] border border-white/10 
                            rounded-2xl p-5 backdrop-blur-xl">

              {/* Close Button */}
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => setOpen(false)}
                  className="text-gray-400 hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              {/* Avatar + Info */}
              <div className="flex items-center gap-4 mb-4">
                
                <div className="w-14 h-14 rounded-full 
                                bg-gradient-to-r from-blue-600 to-indigo-600 
                                flex items-center justify-center text-lg font-bold">
                  {user?.user_metadata?.full_name?.[0] || "U"}
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    {user?.user_metadata?.full_name || "User"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {user?.email}
                  </p>
                </div>

              </div>

              {/* Divider */}
              <div className="h-[1px] bg-white/10 my-3"></div>

              {/* Menu */}
              <div className="space-y-2 text-sm">
                
                <button  onClick={()=>navigate("/profile")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">
                  Profile
                </button>

                <button onClick={()=>navigate("/settings")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">
                  Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-white/5"
                >
                  Logout
                </button>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;