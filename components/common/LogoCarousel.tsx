"use client";
import Image from "next/image";
import { motion, useAnimationFrame } from "framer-motion";
import { useRef } from "react";

const logos = [
  "/images/11.png",
  "/images/12.png",
  "/images/13.png",
  "/images/14.png",
  "/images/15.png",
  "/images/16.webp",
  "/images/17.png",
  "/images/18.webp",
  "/images/19.webp",
];

export default function LogoCarousel() {
  const baseX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useAnimationFrame(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.scrollWidth / 2; 

    baseX.current -= 1.5; 

    if (baseX.current <= -width) {
      baseX.current = 0; 
    }

    containerRef.current.style.transform = `translateX(${baseX.current}px)`;
  });

  return (
    <div className="w-full overflow-hidden pt-20">
      <div
        ref={containerRef}
        className="flex gap-16 will-change-transform justify-center items-center mb-5"
      >
        {[...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos,...logos,...logos].map((logo, index) => (
          <Image
            key={index}
            src={logo}
            alt={`logo-${index}`}
            width={50}
            height={80}
            className="object-contain opacity-80 hover:opacity-100 transition-all"
             onError={() => console.log("IMAGE NOT FOUND:", logo)}
          />
        ))}
      </div>
    </div>
  );
}
