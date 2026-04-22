import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "../supabase";
import {Trash2} from "lucide-react"

const Dashboard = () => {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [input, setInput] = useState("");

  const [user, setUser] = useState(null);
  const [plan, setPlan] = useState("Free");

  // ================= INIT =================
  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      const currentUser = data.user;

      setUser(currentUser);
      setPlan(currentUser?.user_metadata?.plan || "Free");

      if (!currentUser) return;

      const { data: chatsData } = await supabase
        .from("chats")
        .select("*")
        .eq("user_id", currentUser.id)
        .order("created_at", { ascending: false });

      const formatted = chatsData.map((chat) => ({
        id: chat.id,
        name: chat.file_name,
        context: chat.context,
        messages: [],
      }));

      setChats(formatted);

      if (formatted.length > 0) {
        await loadMessages(formatted[0]); // 🔥 always load from DB
      }
    };

    init();
  }, []);

  // ================= BACKEND UPLOAD =================
  const uploadToBackend = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:3000/api/pdf/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Upload failed");

    const data = await res.json();
    return data.text;
  };

  // ================= HANDLE UPLOAD =================
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const extractedText = await uploadToBackend(file);

    const { data: userData } = await supabase.auth.getUser();
    const currentUser = userData.user;

    const { data, error } = await supabase
      .from("chats")
      .insert([
        {
          user_id: currentUser.id,
          file_name: file.name,
          context: extractedText,
        },
      ])
      .select()
      .single();

    if (error) return console.error(error);

    const newChat = {
      id: data.id,
      name: data.file_name,
      context: data.context,
      messages: [],
    };

    setChats((prev) => [newChat, ...prev]);

    // 🔥 Immediately load from DB (important)
    await loadMessages(newChat);
  };

  // ================= LOAD MESSAGES =================
  const loadMessages = async (chat) => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("chat_id", chat.id)
      .order("created_at", { ascending: true });

    if (error) {
      console.error(error);
      return;
    }

    const formatted = data.map((msg) => ({
      text: msg.text,
      ai: msg.is_ai,
    }));

    const updatedChat = {
      ...chat,
      messages: formatted,
    };

    setActiveChat({...updatedChat});

    setChats((prev) =>
      prev.map((c) => (c.id === chat.id ? updatedChat : c))
    );
  };

  // ================= DELETE CHAT =================
  const handleDeleteChat = async (chatId) => {
    if (!confirm("Delete this chat?")) return;

    const { error } = await supabase
      .from("chats")
      .delete()
      .eq("id", chatId);

    if (error) return console.error(error);

    const updatedChats = chats.filter((c) => c.id !== chatId);
    setChats(updatedChats);

    if (activeChat?.id === chatId) {
      if (updatedChats.length > 0) {
        await loadMessages(updatedChats[0]);
      } else {
        setActiveChat(null);
      }
    }
  };

  // ================= SEND MESSAGE =================
  const handleSend = async () => {
    if (!input.trim() || !activeChat) return;

    const userMessage = { text: input, ai: false };

    // 🔥 Optimistic UI
    const tempChat = {
      ...activeChat,
      messages: [...activeChat.messages, userMessage],
    };

    setActiveChat(tempChat);
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat.id ? tempChat : chat
      )
    );

    setInput("");

    try {
      // 🔥 AI RESPONSE
      const res = await fetch("http://localhost:3000/api/pdf/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userMessage.text,
          context: activeChat.context || "",
        }),
      });

      const data = await res.json();

      const aiMessage = {
        text: data.answer || "No response",
        ai: true,
      };

      // 🔥 SAVE TO DB FIRST (IMPORTANT)
      const { error } = await supabase.from("messages").insert([
        {
          chat_id: activeChat.id,
          text: userMessage.text,
          is_ai: false,
        },
        {
          chat_id: activeChat.id,
          text: aiMessage.text,
          is_ai: true,
        },
      ])
      .select();

      // if (error) {
      //   console.error("Insert error:", error);
      //   return;
      // }

      console.log("Data:",data);
      console.log("Error:",error);

      // ALWAYS reload from DB (fix disappearing bug)
      await loadMessages({
        id: activeChat.id,
        name: activeChat.name,
        context: activeChat.context,
      });

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-screen flex bg-[#020617] text-white">

      {/* SIDEBAR */}
      <div className="w-72 m-4 rounded-3xl p-[1px] 
                      bg-gradient-to-b from-white/10 to-transparent">

        <div className="h-full rounded-3xl bg-white/[0.04] 
                        border border-white/10 p-5 flex flex-col">

          {/* Upload */}
          <label className="cursor-pointer mb-6">
            <input type="file" hidden onChange={handleUpload} />
            <div className="py-3 text-center rounded-xl 
                            bg-gradient-to-r from-blue-600 to-indigo-600">
              + Upload PDF
            </div>
          </label>

          {/* Chats */}
          <div className="flex-1 space-y-2 overflow-y-auto">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={`flex justify-between items-center p-3 rounded-xl group ${
                  activeChat?.id === chat.id
                    ? "bg-blue-600/20"
                    : "hover:bg-white/10"
                }`}
              >
                <span
                  onClick={() => loadMessages(chat)}
                  className="cursor-pointer flex-1 text-sm"
                >
                  {chat.name}
                </span>

                <button
                  onClick={() => handleDeleteChat(chat.id)}
                  className="opacity-0 group-hover:opacity-100 text-red-400"
                >
                   <Trash2/>
                </button>
              </div>
            ))}
          </div>

          {/* USER */}
          <div className="mt-6 text-sm">
            {user?.user_metadata?.full_name || "User"} ({plan})
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col px-6 py-5">

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4">
          {activeChat?.messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`max-w-[60%] p-3 rounded-xl ${
                msg.ai
                  ? "bg-white/5 border border-white/10"
                  : "bg-blue-600 ml-auto"
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter"){
                 handleSend();
              } 
            }}
            className="flex-1 p-3 rounded-lg bg-white/5 border border-white/10"
          />

          <button
            onClick={handleSend}
            className="px-5 py-2 bg-blue-600 rounded-lg"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;