const Footer = () => {
  return (
    <footer className="relative pt-24 pb-10 px-6 border-t border-white/10 overflow-hidden">
      
      {/* Section Flow Glow */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[200px] 
                      bg-indigo-500/10 blur-[120px] -translate-x-1/2"></div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-28 h-28 
                      bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-28 h-28 
                      bg-indigo-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto">
        
        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg 
                              bg-gradient-to-r from-blue-600 to-indigo-600 
                              flex items-center justify-center font-bold shadow">
                P
              </div>
              <span className="font-semibold text-lg">PDF AI</span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Turn your PDFs into intelligent conversations with AI.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-white">
              Product
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer">Features</li>
              <li className="hover:text-white transition cursor-pointer">Pricing</li>
              <li className="hover:text-white transition cursor-pointer">API</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-white">
              Company
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer">About</li>
              <li className="hover:text-white transition cursor-pointer">Blog</li>
              <li className="hover:text-white transition cursor-pointer">Careers</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-white">
              Legal
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer">Privacy</li>
              <li className="hover:text-white transition cursor-pointer">Terms</li>
              <li className="hover:text-white transition cursor-pointer">Security</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="flex justify-center mb-6">
          <div className="w-[60%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between 
                        text-sm text-gray-500">
          
          <p>© 2026 PDF AI. All rights reserved.</p>

          {/* Social Icons */}
          <div className="flex gap-5 mt-4 md:mt-0">
            <span className="hover:text-white transition cursor-pointer">🐦</span>
            <span className="hover:text-white transition cursor-pointer">💼</span>
            <span className="hover:text-white transition cursor-pointer">📧</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;