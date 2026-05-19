"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-xl border-b border-white/10 bg-black/20 transition-all duration-300"
    >
      <div className="flex items-center gap-2">
        <Zap className="w-8 h-8 text-[#00BFFF]" />
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00BFFF] to-[#00FFFF]">
          Blue Sting
        </span>
      </div>
      
      <button className="px-6 py-2 rounded-full font-semibold text-white bg-[#00BFFF]/20 border border-[#00BFFF]/50 hover:bg-[#00BFFF] hover:shadow-[0_0_20px_5px_rgba(0,191,255,0.4)] transition-all duration-300">
        Buy Energy
      </button>
    </motion.nav>
  );
}
