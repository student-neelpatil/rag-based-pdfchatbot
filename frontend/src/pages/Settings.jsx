import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [notifications, setNotifications] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setName(data.user?.user_metadata?.full_name || "");
    });
  }, []);

  // 🔥 Update Name
  const handleUpdate = async () => {
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name },
    });

    if (error) alert(error.message);
    else alert("Profile updated!");
  };

  // 🔥 Reset Password
  const handleResetPassword = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: "http://localhost:5173/update-password",
    });

    if (error) alert(error.message);
    else alert("Password reset email sent!");
  };

  // 🔥 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-28">
      
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Settings</h1>

          <button
            onClick={() => navigate("/")}
            className="text-sm text-gray-400 hover:text-white"
          >
            ← Back
          </button>
        </div>

        <div className="space-y-8">

          {/* PROFILE SETTINGS */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="bg-[#020617] border border-white/10 rounded-2xl p-6">
              
              <h2 className="text-lg font-semibold mb-6">
                Profile
              </h2>

              <div className="space-y-4">

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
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
                  className="w-full py-2 rounded-lg 
                             bg-gradient-to-r from-blue-600 to-indigo-600"
                >
                  Save Changes
                </button>

              </div>
            </div>
          </div>

          {/* NOTIFICATIONS */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="bg-[#020617] border border-white/10 rounded-2xl p-6">
              
              <h2 className="text-lg font-semibold mb-6">
                Notifications
              </h2>

              <div className="flex items-center justify-between">
                
                <div>
                  <p className="text-sm font-medium">
                    Email Notifications
                  </p>
                  <p className="text-xs text-gray-400">
                    Receive updates and alerts
                  </p>
                </div>

                {/* Toggle */}
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
                    notifications ? "bg-blue-600" : "bg-gray-700"
                  }`}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full transition ${
                      notifications ? "translate-x-6" : ""
                    }`}
                  />
                </button>

              </div>

            </div>
          </div>

          {/* SECURITY */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="bg-[#020617] border border-white/10 rounded-2xl p-6">
              
              <h2 className="text-lg font-semibold mb-6">
                Security
              </h2>

              <button
                onClick={handleResetPassword}
                className="w-full py-2 rounded-lg border border-white/10 
                           hover:bg-white/5 transition"
              >
                Reset Password
              </button>

            </div>
          </div>

          {/* DANGER ZONE */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-red-500/20 to-transparent">
            <div className="bg-[#020617] border border-red-500/20 rounded-2xl p-6">
              
              <h2 className="text-lg font-semibold mb-4 text-red-400">
                Danger Zone
              </h2>

              <button
                onClick={handleLogout}
                className="w-full py-2 rounded-lg 
                           bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
              >
                Logout
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Settings;