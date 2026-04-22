import { forwardRef } from "react"; 

const About = forwardRef((props, ref) => {
  return (
    <section ref={ref} className="relative py-24 md:py-32 px-6 overflow-hidden">
      
      {/* Section Top Glow (Flow Effect) */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[200px] 
                      bg-indigo-500/10 blur-[120px] -translate-x-1/2"></div>

      {/* Background Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 
                      bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-32 h-32 
                      bg-indigo-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT: PRODUCT VISUAL */}
        <div className="p-[1px] rounded-2xl 
                        bg-gradient-to-b from-white/10 to-transparent">
          
          <div className="bg-[#020617] border border-white/10 
                          rounded-2xl p-6 shadow-xl
                          hover:border-white/20 transition">

            <div className="flex justify-between items-center mb-4">
              <p className="text-xs text-gray-400">📄 research.pdf</p>
              <span className="text-xs text-green-400">Active</span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="bg-gray-800 p-3 rounded-lg">
                What is this document about?
              </div>

              <div className="bg-blue-600 p-3 rounded-lg ml-auto max-w-[80%] shadow">
                It explains Retrieval-Augmented Generation (RAG).
              </div>

              <div className="bg-gray-800 p-3 rounded-lg">
                Give me key points
              </div>

              <div className="bg-blue-600 p-3 rounded-lg ml-auto max-w-[80%] shadow">
                Combines LLMs with external knowledge for better accuracy.
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT: CONTENT */}
        <div>
          
          {/* Section Label */}
          <p className="text-xs tracking-widest text-blue-400 uppercase mb-3">
            About Product
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Transform the Way You{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Read Documents
            </span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg leading-relaxed">
            PDF AI turns complex documents into simple conversations. 
            Instead of manually searching and reading, you can ask questions 
            and instantly get clear, accurate answers.
          </p>

          <p className="mt-4 text-gray-400 leading-relaxed">
            Built using advanced AI techniques, our platform understands context, 
            meaning, and relationships within your documents — giving you insights 
            that traditional search tools simply cannot provide.
          </p>

          {/* Key Benefits */}
          <div className="mt-8 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-blue-400">✔</span>
              Ask questions and get precise answers instantly
            </div>

            <div className="flex items-center gap-3">
              <span className="text-blue-400">✔</span>
              Understand long documents in seconds, not hours
            </div>

            <div className="flex items-center gap-3">
              <span className="text-blue-400">✔</span>
              Extract summaries, insights, and key points easily
            </div>

            <div className="flex items-center gap-3">
              <span className="text-blue-400">✔</span>
              Built for accuracy using Retrieval-Augmented Generation (RAG)
            </div>
          </div>

          {/* Use Cases */}
          <div className="mt-8">
            <p className="text-white font-semibold mb-3">Who is it for?</p>

            <div className="flex flex-wrap gap-3 text-xs">
              {["Students", "Developers", "Researchers", "Professionals"].map((item, i) => (
                <span
                  key={i}
                  className="bg-white/5 border border-white/10 px-3 py-1 rounded-full 
                             hover:bg-white/10 transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
});

export default About;