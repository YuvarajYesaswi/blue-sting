"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { CheckCircle2 } from "lucide-react";

export default function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="relative z-30 bg-black/80 backdrop-blur-3xl py-32 px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
        
        {/* Specs */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-16"
        >
          <div>
            <h3 className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">01. {product.details.powerFormula.title}</h3>
            <p className="text-2xl md:text-4xl font-light text-white leading-relaxed">
              {product.details.powerFormula.description}
            </p>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">02. {product.details.freshness.title}</h3>
            <p className="text-xl text-gray-300 leading-relaxed">
              {product.details.freshness.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            {product.stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold" style={{ color: product.themeColor }}>{stat.val}</div>
                <div className="text-xs uppercase tracking-widest text-gray-500 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Buy Section */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-gray-900/50 border border-white/10 p-12 rounded-3xl relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-white/5 to-transparent blur-3xl pointer-events-none" />
          
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">{product.name}</h2>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-black" style={{ color: product.themeColor }}>{product.buy.price}</span>
              <span className="text-gray-400 text-sm">{product.buy.unit}</span>
            </div>

            <ul className="space-y-4 mb-12">
              {product.buy.processingParams.map((param, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5" style={{ color: product.themeColor }} />
                  {param}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <button 
              className="w-full py-5 rounded-full font-bold text-lg text-black transition-transform hover:scale-105"
              style={{ backgroundColor: product.themeColor, boxShadow: `0 0 30px ${product.themeColor}40` }}
            >
              Order Now
            </button>
            <p className="text-center text-xs text-gray-500 mt-6">
              {product.buy.deliveryPromise}<br/>
              {product.buy.returnPolicy}
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
