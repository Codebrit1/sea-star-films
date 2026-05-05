"use client";
import { motion } from "framer-motion";
import Button from "../common/Button";
import LogoCarousel from "../common/LogoCarousel";

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[800px] sm:min-h-[700px] items-center flex justify-center bg-[url('/images/services/services-bg.webp')] bg-cover bg-center">
      <div className="sm:mb-10 relative z-10 flex flex-col justify-center items-center text-center h-full px-4 md:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white font-grotesk font-bold text-4xl sm:text-[70px] leading-tight pt-12"
        >
          ABOUT SEA STAR PRODUCTIONS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-white/80 mt-4 text-xl sm:text-[22px]"
        >

          
        Sea Star Productions is a London based film Vertical Production Company driven <br className="hidden sm:block"/> by bold storytelling and visual innovation. 
        </motion.p>
        <div className="flex items-center justify-center">

         <Button text="Get In Touch" href="/contact" />
         </div>
      </div>
       <div className="absolute bottom-10 left-0 w-full pt-3">
        <LogoCarousel />
      </div>

    </section>
  );
}
