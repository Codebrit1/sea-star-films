"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface StatItemProps {
  value: string;
  label: string;
}

function AboutAnimatedCounter({ value, label }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });

  const match = value.match(/^(\d+)(.*)$/);
  const numericValue = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : "";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex flex-col items-center text-center bg-[#202020] rounded-3xl py-12"
    >
      <motion.h2 
        className="font-medium text-[#F05A28] "
        style={{ 
          fontSize: "68px",
          fontFamily: "Space Grotesk, sans-serif"
        }}
      >
        <CounterDisplay value={numericValue} suffix={suffix} isInView={isInView} />
      </motion.h2>
      <p 
        className="text-[#D0D0D0]"
        style={{ 
          fontSize: "18px",
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 400
        }}
      >
        {label}
      </p>
    </motion.div>
  );
}

function CounterDisplay({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    const duration = 2000; 
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(value * progress));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, value]);
  
  return <>{count}<span style={{ color: "white" }}>{suffix}</span></>;
}

export default function StatsSection() {
  const stats: StatItemProps[] = [
    { value: "100M", label: "Audience Reach Potential" },
    { value: "20+", label: "Global Platform Collaborations" },
    { value: "1000+", label: "Cinematic Vertical Episodes" },
    { value: "50+", label: "Licensable Titles" },
  ];

  return (
    <div className="py-10">
      <div className="max-w-[1340px] mx-auto w-full px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <AboutAnimatedCounter key={index} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </div>
  );
}