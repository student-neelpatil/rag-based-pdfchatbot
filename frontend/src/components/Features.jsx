import { FileText, Zap, Shield, Search } from "lucide-react";
import { forwardRef } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../reusable/animation";

const Features = forwardRef((props, ref) => {
  const features = [
    {
      icon: <FileText size={26} />,
      title: "Upload PDFs",
      desc: "Easily upload and manage your documents in seconds.",
    },
    {
      icon: <Zap size={26} />,
      title: "Instant Answers",
      desc: "Get lightning-fast responses powered by AI.",
    },
    {
      icon: <Search size={26} />,
      title: "Smart Search",
      desc: "Find relevant information with semantic understanding.",
    },
    {
      icon: <Shield size={26} />,
      title: "Secure & Private",
      desc: "Your data stays safe with enterprise-level security.",
    },
  ];

  return (
    <section ref={ref} className="relative py-24 md:py-32 px-6 overflow-hidden">
      
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading Animation */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-widest text-blue-400 uppercase mb-3">
            Features
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Powerful Features for{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Smart Reading
            </span>
          </h2>

          <p className="mt-5 text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to interact with your PDFs.
          </p>
        </motion.div>

        {/* Cards Animation */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent"
            >
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6
                              hover:-translate-y-1 transition">
                <div className="w-12 h-12 flex items-center justify-center 
                                rounded-xl bg-white/5 mb-4">
                  {f.icon}
                </div>

                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
});

export default Features;