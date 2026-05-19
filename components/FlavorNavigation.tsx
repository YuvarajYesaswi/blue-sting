"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
  products: Product[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onSelect: (index: number) => void;
}

export default function FlavorNavigation({ products, currentIndex, onNext, onPrev, onSelect }: Props) {
  return (
    <>
      {/* Side Arrows */}
      <div className="fixed inset-y-0 left-4 flex items-center z-40 pointer-events-none">
        <button 
          onClick={onPrev}
          className="w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 transition-colors pointer-events-auto"
        >
          <ChevronLeft />
        </button>
      </div>
      
      <div className="fixed inset-y-0 right-4 flex items-center z-40 pointer-events-none">
        <button 
          onClick={onNext}
          className="w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 transition-colors pointer-events-auto"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Bottom Pill */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-black/50 backdrop-blur-xl border border-white/10 p-2 rounded-full flex gap-2 shadow-2xl">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => onSelect(idx)}
              className={`relative px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                currentIndex === idx ? "text-black" : "text-gray-400 hover:text-white"
              }`}
            >
              {currentIndex === idx && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: p.themeColor }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{p.name.replace('Blue Sting ', '')}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
