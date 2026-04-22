import { FileUp, Loader, MessageSquare, BarChart3 } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      title: "Upload PDF",
      desc: "Upload your document securely.",
      icon: <FileUp size={20} />,
      ui: (
        <div className="flex items-center gap-2 text-xs bg-gray-800/80 px-3 py-2 rounded-lg">
          📄 research.pdf
          <span className="text-green-400 ml-auto">Uploaded</span>
        </div>
      ),
    },
    {
      title: "AI Processing",
      desc: "We process and understand your file.",
      icon: <Loader size={20} />,
      ui: (
        <div className="w-full">
          <p className="text-xs text-gray-400">Processing...</p>
          <div className="mt-2 w-full bg-gray-800 h-1 rounded">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-1 w-2/3 rounded animate-pulse"></div>
          </div>
        </div>
      ),
    },
    {
      title: "Ask Questions",
      desc: "Chat naturally with your document.",
      icon: <MessageSquare size={20} />,
      ui: (
        <div className="space-y-2 text-xs">
          <div className="bg-gray-800/80 p-2 rounded">
            What is this about?
          </div>
          <div className="bg-blue-600 p-2 rounded ml-auto w-fit shadow">
            It explains RAG systems.
          </div>
        </div>
      ),
    },
    {
      title: "Get Insights",
      desc: "Receive summaries and answers.",
      icon: <BarChart3 size={20} />,
      ui: (
        <div className="text-xs bg-gray-800/80 p-3 rounded">
          <p className="text-gray-300">Summary:</p>
          <p className="text-gray-400 mt-1">
            Combines LLM + external data for accuracy.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      
      {/* Section Flow Glow */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[200px] 
                      bg-indigo-500/10 blur-[120px] -translate-x-1/2"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 
                      bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-32 h-32 
                      bg-indigo-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-24">
          
          {/* Section Label */}
          <p className="text-xs tracking-widest text-blue-400 uppercase mb-3">
            Workflow
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            How It{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Works
            </span>
          </h2>

          <p className="mt-5 text-gray-400 text-lg max-w-2xl mx-auto">
            A seamless workflow designed for speed and clarity.
          </p>
        </div>

        {/* Steps */}
        <div className="relative space-y-24">
          
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 w-[2px] h-full 
                          bg-gradient-to-b from-transparent via-white/20 to-transparent 
                          -translate-x-1/2 hidden md:block"></div>

          {steps.map((step, i) => (
            <div
              key={i}
              className={`relative flex flex-col md:flex-row items-center ${
                i % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              
              {/* Card */}
              <div className="w-full md:w-[46%] group">
                
                <div className="relative p-[1px] rounded-2xl 
                                bg-gradient-to-b from-white/10 to-transparent">

                  <div className="bg-white/[0.03] backdrop-blur-xl 
                                  border border-white/10 
                                  rounded-2xl p-6
                                  group-hover:border-white/20
                                  group-hover:-translate-y-1
                                  transition duration-300">

                    {/* Icon + Title */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 flex items-center justify-center 
                                      bg-gradient-to-r from-blue-600/20 to-indigo-600/20 
                                      rounded-lg">
                        {step.icon}
                      </div>

                      <h3 className="text-lg font-semibold">
                        {step.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-400 mb-4">
                      {step.desc}
                    </p>

                    {/* UI */}
                    {step.ui}
                  </div>
                </div>
              </div>

              {/* Step Number */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 
                              w-12 h-12 rounded-full 
                              bg-gradient-to-r from-blue-600 to-indigo-600 
                              items-center justify-center text-sm font-bold
                              shadow-lg shadow-blue-600/30">
                {i + 1}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;