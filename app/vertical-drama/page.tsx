"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import About from "@/components/sections/About";
import VerticalDramaFAQs from "@/components/sections/VerticalDramaFAQs";

type Service = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export default function VertialDrama() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const services: Service[] = [
    {
      id: 1,
      title: "Concept Development",
      description:
        "As a leading vertical drama production company, we specialise in developing high-performing short-form content tailored to your platform’s needs. Our vertical drama studio focuses on storytelling aligned with audience trends, delivering fresh narratives for streaming platforms, brands, or licensees. We provide end-to-end support from ideation to delivery for vertical series production."      ,
      image: "/images/services/services-details/s1.webp",
    },
    {
      id: 2,
      title: "Casting & Talent",
      description:
"We provide full casting services for vertical mini series production and branded campaigns. Our team sources talent that connects with audiences, ensuring your vertical short drama production reaches its target viewers. Talent selection is aligned with your visual identity and content goals.",      image: "/images/services/services-details/s5.jpg",
    },
    {
      id: 3,
      title: "Filming",
      description:
"Our agile crews excel in mobile-first video and vertical series production, filming in 9:16 format. As a London-based vertical drama production company, we combine speed and creativity to produce high-quality vertical mini series and branded content. Every production is executed with a vertical-first mindset.",      image: "/images/services/services-details/s3.webp",
    },
    {
      id: 4,
      title: "Post Production",
      description:
"We deliver professional post-production for all major platforms, tailored for vertical drama production. Services include colour grading, sound design, VFX, motion graphics, subtitles, and teasers for TikTok, Instagram, and other mobile-first platforms. Our vertical drama studio ensures fast, polished content that performs consistently.",      image: "/images/services/services-details/1s6.webp",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[500px] flex items-end justify-center bg-[url('/images/services/services-bg.webp')] bg-cover bg-center">
        <div className="max-w-[1340px] mx-auto w-full relative z-10 flex justify-center items-center px-4 py-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-bold text-4xl sm:text-[70px] text-center leading-tight uppercase"
          >
            Vertical Drama Productions
          </motion.h1>
        </div>
      </section>

      {/* SERVICES GRID */}
      <div className="max-w-[1340px] mx-auto w-full py-20 bg-white px-4 sm:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service) => {
            const isActive = activeId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                onClick={() =>
                  setActiveId(isActive ? null : service.id)
                }
                className="relative group overflow-hidden h-[550px] rounded-2xl shadow-lg cursor-pointer"
              >
                {/* IMAGE */}
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-all" />

                {/* CONTENT */}
                <div className="absolute bottom-6 left-6 right-6 text-white transition-all duration-500 max-w-[350px] group-hover:max-w-[500px]">
                  <h3 className="font-grotesk font-bold text-3xl mb-1 transition-colors duration-300 group-hover:text-[#F05A28]">
                    {service.title}
                  </h3>

                  {/* Mobile hint */}
                  <span className="block text-xs text-gray-300 sm:hidden mb-2">
                    Tap to read more
                  </span>

                  {/* DESCRIPTION */}
                  <p
                    className={`text-base text-gray-200 leading-relaxed overflow-hidden transition-all duration-500
                      ${
                        isActive
                          ? "max-h-96"
                          : "max-h-[60px] group-hover:max-h-96"
                      }`}
                  >
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div >
        <About />
      </div>

      {/* FAQ SECTION */}
      <VerticalDramaFAQs />
    </>
  );
}
