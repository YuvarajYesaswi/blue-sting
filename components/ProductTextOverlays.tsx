"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/data/products";

export default function ProductTextOverlays({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Calculate fade ins based on the 500vh container scroll
  const y1 = useTransform(scrollYProgress, [0.0, 0.1, 0.2], [100, 0, -100]);
  const opacity1 = useTransform(scrollYProgress, [0.0, 0.1, 0.2], [0, 1, 0]);

  const y2 = useTransform(scrollYProgress, [0.2, 0.35, 0.5], [100, 0, -100]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.35, 0.5], [0, 1, 0]);

  const y3 = useTransform(scrollYProgress, [0.5, 0.65, 0.8], [100, 0, -100]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.65, 0.8], [0, 1, 0]);

  const y4 = useTransform(scrollYProgress, [0.8, 0.9, 1.0], [100, 0, -100]);
  const opacity4 = useTransform(scrollYProgress, [0.8, 0.9, 1.0], [0, 1, 0]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-20">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center">
        
        {/* Section 1 */}
        <motion.div 
          style={{ y: y1, opacity: opacity1 }}
          className="absolute inset-x-0 top-1/3 text-center px-4"
        >
          <h1 className="text-6xl md:text-9xl font-black text-white drop-shadow-2xl uppercase tracking-tighter mix-blend-difference">
            {product.sections.section1.title}
          </h1>
          <p className="mt-4 text-xl md:text-3xl font-light text-white/80 tracking-widest">
            {product.sections.section1.subtitle}
          </p>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ y: y2, opacity: opacity2 }}
          className="absolute left-8 md:left-24 top-1/2 -translate-y-1/2 max-w-lg"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            {product.sections.section2.title}
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-300">
            {product.sections.section2.subtitle}
          </p>
        </motion.div>

        {/* Section 3 */}
        <motion.div 
          style={{ y: y3, opacity: opacity3 }}
          className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 max-w-lg text-right"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            {product.sections.section3.title}
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-300">
            {product.sections.section3.subtitle}
          </p>
        </motion.div>

        {/* Section 4 */}
        <motion.div 
          style={{ y: y4, opacity: opacity4 }}
          className="absolute inset-x-0 bottom-1/4 text-center px-4"
        >
          <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-wider mix-blend-overlay">
            {product.sections.section4.title}
          </h2>
          <p className="mt-4 text-2xl text-white/90">
            {product.sections.section4.subtitle}
          </p>
        </motion.div>

      </div>
    </div>
  );
}
