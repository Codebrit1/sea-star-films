"use client"
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import logo from "@/public/logos/logo.webp";

  const question = [
    {
      question: "Made For Vertical. Edited For Vertical.",
      answer: "We shoot and edit for exclusively vertical video production. No cropping, no repurposing, just professional mobile native content."
    },
    {
      question: "Fast Turnarounds Without Compromise.",
      answer: "We work to the standard tight vertical timelines whilst maintaining amazing quality. We source industry standard equipment from sister company Sea Star Rentals, and our crew all have roots in HETV and feature films."
    },
    {
      question: "Platform Ready Episodic Packs.",
      answer: "We can handle everything from script to marketing materials for your platform. We also have a catalogue of ready to license premium tiles to ensure fresh content is always available for your audience."
    },
    {
      question: "Accent Ready Casting.",
      answer: "As a multi-city production company, we tap into a vast international talent pool to cast incredible vertical actors across a range of profiles. We can source American, European, and British accents with ease, ensuring your project has the perfect global appeal regardless of the location."
    },

  ];
export default function WhyChooseUs() {
const [openIndex, setOpenIndex] = useState(0);
 const toggleFAQ = (index:number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return(
     <>
     <div
        className="mx-auto sm:px-0 px-4 w-full sm:py-14 sm:pt-16 flex-col justify-between items-start bg-cover bg-center">
        <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-0 sm:flex justify-between items-start">
        <div className="max-w-[1340px] mx-auto w-full py-10 flex justify-between items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-[#252525] mt-4 font-bold text-xl sm:text-[30px]"
            >
              Sea Star Productions
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[#252525] font-bold text-4xl sm:py-0 py-6 sm:text-[50px] leading-tight max-w-4xl"
            >
           Who We Are<span className="text-[#F05A28]">.</span>
            </motion.h1>
             <Image src={logo} alt="Sea Star" width={320} height={150} className="py-10" />
          </div>
           
          
         
        </div>
          <div className="max-w-[1340px] mx-auto w-full px-6">
          <div className="sm:max-w-7xl">
            {question.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`mb-4 bg-[#202020] rounded-lg overflow-hidden ${openIndex === index ? "border-2 border-[#F05A28] " : "border-b-4 border-[#F05A28] "}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left transition-colors"
                >
                  <span className="text-white font-normal  sm:text-4xl pr-4">
                    {faq.question}
                  </span>
                  <div className="shrink-0">
                    {openIndex === index ? (
                      <svg
                        className="w-6 h-6 text-white border-2 border-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 12H4"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-6 h-6 text-white border-2 border-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    )}
                  </div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-white leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
       

        
        
        
        </div>
       
      </div>
     </>
  )
}



