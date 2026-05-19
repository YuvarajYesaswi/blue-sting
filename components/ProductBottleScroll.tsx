"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
  product: Product;
}

export default function ProductBottleScroll({ product }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameCount = 192; // ezgif-frame-001.jpg to ezgif-frame-192.jpg
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(frameCount);
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, '0');
      img.src = `${product.folderPath}/ezgif-frame-${frameNum}.jpg`;
      
      const index = i - 1;
      img.onload = () => {
        loadedImages[index] = img;
        loadedCount++;
        
        // Update state progressively so it doesn't wait for all 15MB to load
        // We trigger a state update every few frames or on the first frame to show it immediately
        if (loadedCount === 1 || loadedCount % 10 === 0 || loadedCount === frameCount) {
          setImages([...loadedImages]);
        }
      };
    }
  }, [product.folderPath]);

  // Update canvas on scroll
  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const render = (progress: number) => {
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(progress * frameCount))
      );
      
      const img = images[frameIndex];
      if (!img) return;

      context.clearRect(0, 0, canvas.width, canvas.height);

      // object-fit: contain logic
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.min(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      context.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      requestAnimationFrame(() => render(latest));
    });

    // Initial render
    render(0);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(scrollYProgress.get());
    };
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="h-[500vh] relative w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover z-10"
        />
        
        {/* Glow behind bottle */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 blur-[100px] rounded-full z-0 transition-colors duration-1000"
          style={{ backgroundColor: product.themeColor, opacity: 0.3 }}
        />
      </div>
    </div>
  );
}
