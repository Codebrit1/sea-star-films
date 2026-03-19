"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import About from "@/components/sections/About";
import Interview from "@/components/sections/Interview";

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
        "As a microdrama production company, we specialise in developing high performing, short form content tailored for your platform’s needs. Our vertical content development process focuses on storytelling that aligns with audience trends, whilst bringing fresh storytelling to your platform. Whether you’re a streaming platform, brand or licensee we offer end to end support from ideation to delivery.",
      image: "/images/services/services-details/s1.webp",
    },
    {
      id: 2,
      title: "Casting & Talent",
      description:
        "We provide full casting services, sourcing talent that connects with online audiences. From narrative microdrama production to branded campaigns, we find the right faces to connect your story to your target audience. Our casting agents work closely with you to align talent with your visual identity and content goals.",
      image: "/images/services/services-details/s5.jpg",
    },
    {
      id: 3,
      title: "Filming",
      description:
        "Our agile crews are experts in mobile first video and mini series content, filming especially for vertical 9:16 formats. As a London based microdrama production company, we combine speed and excellence to produce high quality miniseries and vertical content. Whether it’s a vertical drama or branded content, our team handles everything with a creative, vertical first mindset.",
      image: "/images/services/services-details/s3.webp",
    },
    {
      id: 4,
      title: "Post Production",
      description:
        "We offer prime video editing for all major platforms, with specialised post production services tailored to vertical formats. Our team handles everything from colour grading, sound design, VFX, and motion graphics to subtitles and teasers for TikTok, Instagram, and all mobile first apps. As a mobile first production company, we focus on delivering fast, polished content that performs every time.",
      image: "/images/services/services-details/1s6.webp",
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
      <div className="pb-20">
        <About />
      </div>
    </>
  );
}
