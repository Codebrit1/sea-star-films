"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

type Service = {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  video: string[]; 
  href: string;
};

const services: Service[] = [
    {
    id: 1,
    title: "Branded Microdrama Services",
    description:
      "We produce premium 9:16 episodic series for brands and platforms, delivered as a full campaign ready package.",
    image: "/images/140.png",
    tags: ["Vertical brand storytelling", "Narrative led", "Tailored for 9:16 viewing"],
    video: [""],
    href: "/branded-microdrama",
  },
  {
    id: 2,
    title: "Vertical Drama Productions",
    description:
      "We specialise in high performing, story led microdramas and vertical content, tailored to your platform’s needs and audience trends. From casting and filming to post production, we provide end to end support to deliver polished, mobile first content that engages and entertains.",
    image: "",
    tags: ["Concept development", "Casting and talent", "Filming", "Post production"],
    video: ["/video/Vertical-Drama-Productions.MOV"],
    href: "/vertical-drama",
  },

  {
    id: 3,
    title: "Line Production services",
   description: "We are a UK based line production partner for global studios and producers, delivering seamless production support for television and film across London and the UK. Working with global clients, we handle everything from local compliance to post, ensuring every project runs smoothly, efficiently, and fully under control. With Sea Star, your vision is handled with speed, discretion, and precision.",
    image: "/images/services/whatwedo3.webp",
    tags: ["Location scouting", "Casting", "Experienced crew", "Fast track production"],
    video: [""],
    href: "/line-production",
  },
  {
    id: 4,
    title: "Licensing & Content Partnerships",
    description:
      "Our catalogue blends original productions with hand picked microdramas from leading production companies and platforms. It gives partners access to mini series, microdramas, and vertical content crafted to resonate with modern vertical audiences.",
    image: "/images/services/licensing.jpg",
    tags: [
      "AVOD, SVOD, VOD and FAST platforms",
      "Premium microdramas",
      "Flexible Deal Structures",
    ],
    video: [""],
    href: "/licensing-content",
  },
];

function ServiceCard({ service }: { service: Service }) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const hasMultipleVideos = service.video.length > 1;

  return (
    <div className="bg-[#f8f8f8] w-full rounded-2xl shadow-lg mt-10 p-4 sm:p-8 border-4 border-[#d9d9d977]">
      <div className="w-full sm:flex gap-8">
        <div className="bg-[#E7EDEC] sm:p-4 rounded-2xl sm:w-[50%]">
          <div className="sm:w-full px-5 py-5 flex flex-col justify-between h-full group">
            <div>
              <Link href={service.href}>
                <h2 className="text-3xl sm:text-5xl font-bold text-[#252525] mb-4">
                  {service.title}
                </h2>
              </Link>
              <p className="text-[#6E6E73] font-normal text-lg sm:text-xl mb-4">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {service.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-[#D9E5E3] text-[#252525] font-dmSans text-base rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <Link href={service.href}>
              <div className="p-2 bg-[#F05A28] flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md transition group-hover:translate-y-[-2px]">
                <FiArrowUpRight className="text-white text-3xl" />
              </div>
            </Link>
          </div>
        </div>

        <div className="sm:w-[50%] pt-10 sm:pt-0 flex flex-col items-center">
          <div className="w-full rounded-2xl overflow-hidden">
            <video
              key={service.video[activeVideoIndex]} 
              src={service.video[activeVideoIndex]}
              poster={service.image}
              className="w-full h-[550px] object-cover rounded-2xl"
              height={550}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {hasMultipleVideos && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {service.video.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveVideoIndex(idx);
                  }}
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    idx === activeVideoIndex
                      ? "bg-[#F05A28] scale-110"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Show video ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ServicesWhatWeDo() {
  return (
    <>
      <div className="sm:px-0 px-4 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-12 sm:py-20 sm:flex justify-between items-start bg-white">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-black mt-4 font-semibold font-DM_Sans text-xl sm:text-[clamp(2rem,2.5vw,1.25rem)]"
          >
            <span className="text-[#F05A28] align-baseline relative -top-[0.2em]">
              .
            </span>{" "}
            Services
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-black font-grotesk font-bold text-4xl sm:text-[clamp(4rem,6vw,5rem)] leading-tight max-w-4xl"
          >
            What We Do <span className="text-[#F05A28]">.</span>
          </motion.h1>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[#6E6E73] text-lg max-w-xl pt-10">
            Shaping visions into reality. From branding to production, we create
            experiences that resonate.
          </p>
          <Link href="/contact">
          <p className="text-[#F05A28] text-lg max-w-xl pt-3 font-semibold cursor-pointer hover:underline transition-all">
           Get In Touch
          </p>
          </Link>
        </div>
      </div>

      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20">
        <div className="sm:mx-auto w-full rounded-3xl">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </>
  );
}
