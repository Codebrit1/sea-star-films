"use client";
import { motion } from "framer-motion";
import Button from "../common/Button";
import LogoCarousel from "../common/LogoCarousel";


const VerticalCarousel = () => {
  const column1Images = [
    "/images/services/service1.webp",
    "/images/services/service2.webp",
    "/images/services/service3.webp"
  ];

  const column2Images = [
   "/images/services/service4.webp",
    "/images/services/service5.webp",
    "/images/services/service6.webp"
  ];

  return (
    <div className="flex gap-4 h-[550px] overflow-hidden">
     
      <div className="flex flex-col gap-4 w-[200px]">
        <motion.div
          animate={{
            y: [0, -100 * column1Images.length]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex flex-col gap-4"
        >
          {[...column1Images, ...column1Images].map((img, idx) => (
            <div key={idx} className="w-[200px] h-[280px] flex-shrink-0 rounded-lg overflow-hidden">
              <img 
                src={img} 
                alt={`Carousel ${idx}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex flex-col gap-4 w-[200px]">
        <motion.div
          animate={{
            y: [-100 * column2Images.length, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex flex-col gap-4"
        >
          {[...column2Images, ...column2Images].map((img, idx) => (
            <div key={idx} className="w-[200px] h-[280px] flex-shrink-0 rounded-lg overflow-hidden">
              <img 
                src={img} 
                alt={`Carousel ${idx}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default function ServicesHero() {
  return (
    <section className="relative w-full min-h-[700px] sm:min-h-[800px] items-end flex justify-end bg-[url('/images/services/services-bg.webp')] bg-cover bg-center">
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full relative z-10 flex flex-row justify-between items-center h-full px-4 md:px-4 lg:px-4 py-20">
       
        <div className="w-full sm:max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-bold text-4xl sm:text-[70px] leading-tight uppercase"
          >
            Our Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-white/80 mt-4 text-xl sm:text-[22px]"
          >
            Vertical Drama, Microdrama & Mini-Series Production
          </motion.p>
          
          <div className="flex items-center justify-start">
            <Button text="Get In Touch" href="/contact" />
          </div>
          <div className="bottom-20 left-0">
          <LogoCarousel />
          </div>
        </div>

        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="hidden lg:block"
        >
          <VerticalCarousel />
        </motion.div>
      </div>
    </section>
  );
}