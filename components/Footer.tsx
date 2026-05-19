export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/10 py-16 px-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#00BFFF] to-transparent opacity-50 blur-sm"></div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(0,191,255,0.8)]">Blue Sting</h3>
          <p className="text-gray-400 text-sm">The future of energy drinks. Engineered for speed, focus, and unstoppable power.</p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Shop</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-[#00BFFF] cursor-pointer transition-colors">Original</li>
            <li className="hover:text-[#E0FF00] cursor-pointer transition-colors">Nano Banana</li>
            <li className="hover:text-[#C0C0C0] cursor-pointer transition-colors">Ice Rush</li>
            <li className="hover:text-white cursor-pointer transition-colors">Merch</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
            <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-white cursor-pointer transition-colors">Shipping</li>
            <li className="hover:text-white cursor-pointer transition-colors">Returns</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Join the Grid</h4>
          <p className="text-gray-400 text-sm mb-4">Get exclusive drops and energy insights.</p>
          <div className="flex">
            <input type="email" placeholder="ENTER EMAIL" className="bg-black/50 border border-white/20 text-white px-4 py-2 rounded-l-md focus:outline-none focus:border-[#00BFFF] w-full" />
            <button className="bg-[#00BFFF] text-black font-bold px-4 py-2 rounded-r-md hover:bg-[#00FFFF] transition-colors">
              &rarr;
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-white/10 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} Blue Sting Energy. All rights reserved.
      </div>
    </footer>
  );
}
