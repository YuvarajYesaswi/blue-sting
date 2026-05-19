"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import ProductDetails from "@/components/ProductDetails";
import FlavorNavigation from "@/components/FlavorNavigation";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeProduct = products[currentIndex];

  // Update background globally
  useEffect(() => {
    document.documentElement.style.setProperty('--product-gradient', activeProduct.gradient);
    
    // Scroll to top when flavor changes smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex, activeProduct.gradient]);

  const nextFlavor = () => setCurrentIndex((prev) => (prev + 1) % products.length);
  const prevFlavor = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <FlavorNavigation 
        products={products}
        currentIndex={currentIndex}
        onNext={nextFlavor}
        onPrev={prevFlavor}
        onSelect={setCurrentIndex}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeProduct.id}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="relative"
        >
          {/* Engine: Scroll Animation & Text */}
          <div className="relative w-full">
            <ProductBottleScroll product={activeProduct} />
            <ProductTextOverlays product={activeProduct} />
          </div>

          {/* Details & CTA */}
          <ProductDetails product={activeProduct} />

          {/* Next Flavor Banner */}
          <div className="py-32 flex justify-center bg-black/90 border-t border-white/5 relative overflow-hidden z-30">
            <button 
              onClick={nextFlavor}
              className="group flex items-center gap-4 text-4xl md:text-6xl font-black text-white hover:text-transparent bg-clip-text transition-all duration-500"
              style={{ backgroundImage: activeProduct.gradient }}
            >
              Experience Next Flavor 
              <motion.span 
                className="inline-block text-white group-hover:translate-x-4 transition-transform duration-500"
              >
                &rarr;
              </motion.span>
            </button>
          </div>

        </motion.div>
      </AnimatePresence>
      
      <Footer />
    </main>
  );
}
