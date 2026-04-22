import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate=useNavigate();
  return (
    <section className="relative pt-36 pb-20 px-6 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-5xl md:text-6xl m-3 font-bold leading-tight">
            Turn PDFs into
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              {" "}AI Conversations
            </span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-lg">
            Stop scrolling through documents. Upload your PDFs and get instant,
            accurate answers powered by AI.
          </p>

          <div className="mt-8 flex gap-4">
            <button onClick={()=>navigate("/dashboard")} className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-500 transition shadow-lg shadow-blue-600/20">
              Get Started
            </button>

            <button className="bg-gray-800 px-6 py-3 rounded-xl hover:bg-gray-700 transition">
              Live Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-10 flex gap-8 text-sm text-gray-400">
            <div>
              <p className="text-white font-semibold text-lg">10K+</p>
              Users
            </div>
            <div>
              <p className="text-white font-semibold text-lg">50K+</p>
              PDFs Processed
            </div>
            <div>
              <p className="text-white font-semibold text-lg">99%</p>
              Accuracy
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (CHAT MOCK UI 🔥) */}
        <div className="relative">
          
          <div className="bg-[#020617] border border-gray-800 rounded-2xl shadow-2xl p-4 w-full max-w-md mx-auto">
            
            {/* Fake Header */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">📄 research.pdf</p>
              <span className="text-xs text-green-400">Active</span>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 text-sm">
              
              <div className="bg-gray-800 p-3 rounded-lg">
                What is the main topic of this document?
              </div>

              <div className="bg-blue-600 p-3 rounded-lg ml-auto max-w-[80%]">
                This document explains Retrieval-Augmented Generation (RAG) and its applications.
              </div>

              <div className="bg-gray-800 p-3 rounded-lg">
                Can you summarize it?
              </div>

              <div className="bg-blue-600 p-3 rounded-lg ml-auto max-w-[80%]">
                Sure! It discusses combining LLMs with external data sources for better accuracy.
              </div>

            </div>

            {/* Input */}
            <div className="mt-4 flex gap-2">
              <input
                className="flex-1 bg-gray-800 px-3 py-2 rounded-lg outline-none text-xs"
                placeholder="Ask anything..."
              />
              <button className="bg-blue-600 px-3 py-2 rounded-lg text-xs">
                Send
              </button>
            </div>
          </div>

          {/* Floating effect boxes */}
          <div className="absolute -top-6 -right-6 bg-blue-500/20 w-24 h-24 blur-2xl rounded-full"></div>
          <div className="absolute -bottom-6 -left-6 bg-indigo-500/20 w-24 h-24 blur-2xl rounded-full"></div>

        </div>
      </div>
    </section>
  );
};

export default Hero;