"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Link from "next/link";


export default function ServiceTestemonial() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.firstElementChild?.clientWidth || 350;
    carouselRef.current.scrollBy({ left: cardWidth + 24, behavior: "smooth" });
  };

  const scrollLeft = () => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.firstElementChild?.clientWidth || 350;
    carouselRef.current.scrollBy({ left: -(cardWidth + 24), behavior: "smooth" });
  };

  const testimonials = [
    {
      id: 1,
      name: "Shorten Platform",
      designation: "Barlas Ateşli",
      image: "/images/testimonials/client1.jpeg",
      rating: 5,
      text: "Working with Sea Star Productions on six vertical drama projects has been a consistently exceptional experience"
    },
    {
      id: 2,
     name: "Shorten Platform",
      designation: "Barlas Ateşli",
      image: "/images/testimonials/client1.jpeg",
      rating: 5,
      text: "Their creative insight, efficiency, and deep understanding of short form storytelling make them invaluable partners in today’s digital landscape"
    },
     {
      id: 3,
      name: "Shorten Platform",
      designation: "Barlas Ateşli",
      image: "/images/testimonials/client1.jpeg",
      rating: 5,
      text: "Working with Sea Star Productions on six vertical drama projects has been a consistently exceptional experience"
    },
  ];

  useEffect(() => {
    const existingScript = document.getElementById("shapo-embed-js");
    if (existingScript) return;

    const script = document.createElement("script");
    script.id = "shapo-embed-js";
    script.src = "https://cdn.shapo.io/js/embed.js";
    script.type = "text/javascript";
    script.defer = true;

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  return (
    <>
     
      <div className="sm:px-0 px-4 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full sm:flex justify-between items-start bg-white">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-black mt-4 font-semibold font-DM_Sans text-xl sm:text-[clamp(2rem,2.5vw,1.25rem)]"
          >
            Testimonials
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-black font-grotesk font-bold text-4xl sm:text-[60px] max-w-4xl"
          >
            Praise, Proof, & Partnerships.{" "}
            <span className="text-[#F05A28]">.</span>
          </motion.h1>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[#6E6E73] text-lg max-w-xl pt-10">
            Shaping visions into reality. From branding to production, we create
            experiences that resonate.
          </p>
            <Link href="/contact">
          <p className="text-[#F05A28] text-lg max-w-xl pt-3 font-semibold cursor-pointer hover:underline transition-all">
            Get in Touch
          </p>
               </Link>
        </div>
      </div>

      
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-4 sm:px-0 sm:flex justify-between items-start gap-8 mt-12">
        
       
        <div className="flex-1 max-w-[770px]">
          
          

        
    

<div className="relative w-full">

  
  <button
    onClick={scrollLeft}
    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 sm:w-14 sm:h-14 rounded-full bg-[#F05A28] flex items-center justify-center hover:scale-105 transition z-10"
  >
    <FiChevronLeft className="text-white text-3xl" />
  </button>


  <div
    ref={carouselRef}
    className="flex gap-6 overflow-x-scroll scroll-smooth pb-8"
    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
  >
    {testimonials.map((testimonial, index) => {
      const isAlt = index % 2 === 1;

      return (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          className="min-w-[350px] xs:min-w-[330px] sm:min-w-[370px] h-[460px] relative rounded-3xl p-8 flex flex-col bg-[#E7EDEC] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/testimonials/testemonialbg.webp')" }}
        >
         
          {isAlt ? (
            <>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-300">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                      width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-[#F05A28] text-lg">★</span>
                    ))}
                  </div>

                  <h3 className="text-[#252525] text-[22px] font-bold font-grotesk">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-800 opacity-50 text-[16px] font-DM_Sans">
                    {testimonial.designation}
                  </p>
                </div>
              </div>

             
              <div className="w-full flex justify-end mt-6">
                <div className="h-[1.5px] bg-[#F7F7F7] w-full"></div>
              </div>

              <p className="text-[#252525] text-[20px] font-medium font-DM_Sans pt-6 pr-8">
                {testimonial.text}
              </p>
            </>
          ) : (
            <>
              <div className="text-[#F05A28] text-5xl font-serif absolute top-6 right-8">
                {"“"}
              </div>

              <p className="text-[#252525] text-[20px] font-medium font-DM_Sans pt-6 pr-8">
                {testimonial.text}
              </p>

              <div className="w-full flex justify-end mt-6">
                <div className="h-[1.5px] bg-[#F7F7F7] w-full"></div>
              </div>

              <div className="flex items-center gap-4 pt-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-300">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-[#F05A28] text-lg">★</span>
                    ))}
                  </div>

                  <h3 className="text-[#252525] text-[22px] font-bold font-grotesk">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-800 opacity-50 text-[16px] font-DM_Sans">
                    {testimonial.designation}
                  </p>
                </div>
              </div>
            </>
          )}
 
        </motion.div>
      );
    })}

    
  </div>


  <button
    onClick={scrollRight}
    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 sm:w-14 sm:h-14 rounded-full bg-black flex items-center justify-center hover:scale-105 transition z-10"
  >
    <FiChevronRight className="text-white text-3xl" />
  </button>
</div>

 
        </div>


       
        <video
          className="pt-10 sm:pt-0 w-full sm:max-w-[300px] h-[700px] rounded-3xl lg:max-w-[350px] md:max-w-[250px] xl:max-w-[500px] mx-auto"
          src="/video/vertical-drama.MP4"
          autoPlay 
          loop
          muted
          playsInline
        />
      </div>

      
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}
