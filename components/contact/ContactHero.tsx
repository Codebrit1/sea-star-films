"use client";
import { motion } from "framer-motion";


export default function ContactHero() {
  return (
    <section className="relative w-full min-h-[400px] sm:min-h-[500px] items-center flex justify-center bg-[url('/images/gallery/gallery-bg.webp')] bg-cover bg-center">
      <div className="sm:mb-0 relative z-10 flex flex-col justify-center items-center text-center h-full px-4 md:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white font-grotesk uppercase font-bold text-4xl sm:text-[70px] leading-tight pt-12"
        >
        Contact Us
        </motion.h1>
      </div>


    </section>
  );
}
