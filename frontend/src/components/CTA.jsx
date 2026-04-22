const CTA = () => {
  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      
      {/* Section Flow Glow */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[200px] 
                      bg-indigo-500/10 blur-[120px] -translate-x-1/2"></div>

      {/* Background Transition */}
      <div className="absolute inset-0 bg-gradient-to-b 
                      from-transparent via-[#020617] to-[#020617]"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 
                      bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-32 h-32 
                      bg-indigo-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto text-center">
        
        {/* Section Label */}
        <p className="text-xs tracking-widest text-blue-400 uppercase mb-3">
          Get Started
        </p>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto">
          Stop scrolling through PDFs.{" "}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Start asking.
          </span>
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
          Turn complex documents into simple conversations and get answers instantly.
        </p>

        {/* Feature Strip */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          
          {[
            {
              icon: "⚡",
              title: "Instant Answers",
              desc: "No searching, just ask and get results.",
            },
            {
              icon: "🔍",
              title: "Smart Understanding",
              desc: "AI understands context, not just keywords.",
            },
            {
              icon: "🔐",
              title: "Secure & Private",
              desc: "Your documents stay completely safe.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-white/[0.02] border border-white/10 
                         rounded-xl p-4 hover:border-white/20 transition"
            >
              <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
                {item.icon}
              </div>

              <div>
                <p className="text-white font-medium">{item.title}</p>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}

        </div>

        {/* Trust Line */}
        <div className="mt-16">
          <p className="text-xs text-gray-500">
            Free to start • No credit card required • Cancel anytime
          </p>
        </div>

      </div>
    </section>
  );
};

export default CTA;