import { useState } from "react";
import { forwardRef } from "react"; 

const Pricing = forwardRef((props,ref) => {
  const [active, setActive] = useState(1); // default: Pro selected

  const plans = [
    {
      name: "Free",
      price: "₹0",
      desc: "For individuals getting started",
      features: [
        "Upload up to 3 PDFs",
        "Basic AI responses",
        "Limited queries per day",
      ],
    },
    {
      name: "Pro",
      price: "₹499/mo",
      desc: "For power users",
      features: [
        "Unlimited PDF uploads",
        "Advanced AI responses",
        "Faster processing",
        "Priority support",
      ],
    },
    {
      name: "Team",
      price: "₹999/mo",
      desc: "For teams & businesses",
      features: [
        "Everything in Pro",
        "Multi-user access",
        "Shared workspaces",
        "Admin controls",
      ],
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6">
      
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 w-[500px] h-[500px] 
                      bg-indigo-600/20 blur-[120px] -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-4xl md:text-5xl font-bold">
          Simple{" "}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Pricing
          </span>
        </h2>

        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Choose a plan that fits your needs.
        </p>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          
          {plans.map((plan, i) => {
            const isActive = active === i;

            return (
              <div
                key={i}
                onClick={() => setActive(i)}
                className={`cursor-pointer p-[1px] rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-b from-blue-500/40 to-indigo-500/20 scale-105"
                    : "bg-gradient-to-b from-white/10 to-transparent hover:scale-105"
                }`}
              >
                
                <div
                  className={`h-full rounded-2xl p-6 border transition-all duration-300 ${
                    isActive
                      ? "bg-[#020617] border-blue-500/30 shadow-xl shadow-blue-500/10"
                      : "bg-white/[0.03] border-white/10 hover:border-white/20"
                  }`}
                >

                  {/* Name */}
                  <h3 className="text-lg font-semibold">{plan.name}</h3>

                  {/* Price */}
                  <p className="mt-4 text-3xl font-bold">{plan.price}</p>

                  <p className="text-sm text-gray-400 mt-1">
                    {plan.desc}
                  </p>

                  {/* Features */}
                  <ul className="mt-6 space-y-3 text-sm text-gray-400">
                    {plan.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-blue-400">✔</span> {f}
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <button
                    className={`mt-8 w-full py-2 rounded-lg font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/20"
                        : "bg-white/5 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    Get Started
                  </button>

                </div>

                {/* Active Badge */}
                {isActive && (
                  <div className="absolute top-3 right-3 text-xs px-2 py-1 
                                  bg-blue-600 rounded-full">
                    Selected
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
});

export default Pricing;