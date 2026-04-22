import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import ProfileDropdown from "../pages/ProfileDropdown";

const Header = ({ scrollToSection, refs }) => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  // 🔥 Get user session
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // 🔥 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setProfileOpen(false);
    navigate("/");
  };

  return (
    <header className="fixed top-0 w-full z-50">
      <div className="mx-auto max-w-7xl mt-4 px-6">
        
        <div className="relative flex items-center justify-between h-16 px-6 rounded-2xl 
                        bg-white/5 backdrop-blur-xl border border-white/10
                        shadow-lg shadow-black/20">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={()=>navigate("/")}>
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 
                            w-9 h-9 rounded-lg flex items-center justify-center 
                            font-bold shadow-md">
              P
            </div>
            <span className="font-semibold text-white text-lg tracking-wide">
              PDF AI
            </span>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            
            {/* 🔓 NOT LOGGED IN */}
            {!user ? (
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 rounded-lg 
                           border border-white/10 
                           text-gray-300 
                           hover:text-white 
                           hover:border-white/20 
                           hover:bg-white/5
                           transition"
              >
                Sign In
              </button>
            ) : (
             <ProfileDropdown user={user}/>
            )}

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-lg 
                         flex flex-col justify-center items-center gap-1
                         bg-white/5 hover:bg-white/10 transition"
            >
              <span className="w-5 h-[2px] bg-white"></span>
              <span className="w-5 h-[2px] bg-white"></span>
              <span className="w-5 h-[2px] bg-white"></span>
            </button>
          </div>

          {/* Dropdown (Navigation) */}
          {open && (
            <div className="absolute right-6 top-20 w-56 
                            p-[1px] rounded-2xl 
                            bg-gradient-to-b from-white/10 to-transparent">
              
              <div className="bg-[#020617]/95 backdrop-blur-xl 
                              border border-white/10 
                              rounded-2xl p-4 space-y-3
                              shadow-xl shadow-black/30">

                <button
                  onClick={() => {
                    scrollToSection(refs.aboutRef);
                    setOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/5"
                >
                  About
                </button>

                <button
                  onClick={() => {
                    scrollToSection(refs.featuresRef);
                    setOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/5"
                >
                  Features
                </button>

                <button
                  onClick={() => {
                    scrollToSection(refs.pricingRef);
                    setOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/5"
                >
                  Pricing
                </button>

              </div>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};

export default Header;