"use client";
import { motion } from "framer-motion";
import Button from "../common/Button";


export default function InsightHero() {
  return (
    <section className="relative w-full min-h-[600px] sm:min-h-[600px] items-center flex justify-center bg-[url('/images/gallery/gallery-bg.webp')] bg-cover bg-center">
      <div className="sm:mb-0 relative z-10 flex flex-col justify-center items-center text-center h-full px-4 md:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white font-grotesk uppercase font-bold text-4xl sm:text-[70px] leading-tight pt-12"
        >
        Insights & Stories
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-white/80 mt-4 text-xl sm:text-[20px]"
        >
            Explore industry trends, expert perspectives, and creative journeys that bring ideas to life.
        </motion.p>
        <div className="flex items-center justify-center">

        <Button text="Read Latest Blog" href="#insight-blogs" />
         </div>
      </div>


    </section>
  );
}
