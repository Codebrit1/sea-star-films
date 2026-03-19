"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

const team = [
  {
    name: "Deniz Yıldız",
    role: "Founder and Executive Producer",
    img: "/images/team/deniz.webp",
  },
  {
    name: "Zeynep Yıldız",
    role: "Co-Founder, Producer and Casting",
    img: "/images/team/zeynep.webp",
  },
  {
    name: "Defne Turan",
    role: "Head of Production",
    img: "/images/team/defne.webp",
  },
  {
    name: "Scott Di Lalla",
    role: "HOD",
    img: "/images/team/scott.webp",
  },
  {
    name: "Andrea M. Cantinella",
    role: "HOD",
    img: "/images/team/andrea.webp",
  },
  {
    name: "Dan Löwenstein",
    role: "HOD",
    img: "/images/team/dan.webp",
  },
];

export default function TheVisionaries() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollRight = () => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.firstElementChild?.clientWidth || 350;
    carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  const scrollLeft = () => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.firstElementChild?.clientWidth || 350;
    carouselRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
  };
  return (
    <>
      <div
        className="mx-auto w-full sm:py-12 flex-col justify-between items-start bg-cover bg-center"
        style={{ backgroundImage: "url('/images/team-bg.webp')" }}
      >
        <div className="max-w-[1340px] mx-auto w-full px-4 sm:px-0 py-10 sm:flex justify-between items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-[#252525] mt-4 font-bold text-xl sm:text-[30px]"
            >
              <span className="text-[#F05A28] align-baseline relative -top-[0.2em]">
                .
              </span>
              Team
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-[#252525] font-bold text-4xl py-2 sm:py-0 sm:text-[50px] leading-tight max-w-4xl"
            >
              The Visionaries<span className="text-[#F05A28]">.</span>
            </motion.h1>
            <p className="text-[#252525] text-lg max-w-xl pt-3 font-semibold">
              A team of creators, strategists, and visionaries shaping
              exceptional experiences.
            </p>
            <p className="text-[#F05A28] text-lg max-w-xl pt-3 font-semibold cursor-pointer hover:underline transition-all">
              More About Team
            </p>

            <div className="flex items-center gap-4 py-10">
              <button
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full bg-[#F05A28] flex items-center justify-center hover:scale-105 transition"
              >
                <FiChevronLeft className="text-white text-3xl" />
              </button>

              <button
                onClick={scrollRight}
                className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:scale-105 transition"
              >
                <FiChevronRight className="text-white text-3xl" />
              </button>
            </div>
          </div>
        <div
  className="max-w-[1340px] mx-auto w-full py-10 flex items-start justify-start gap-6 overflow-x-hidden"
  ref={carouselRef}
>
  {team.map((member) => (
  
      <Link
      href="/visionaries"
  key={member.name}
  onClick={() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0 });
    }, 80);
  }}
  className="shrink-0 p-4 flex flex-col items-center text-left
             w-full sm:w-[calc((100%-1.5rem*2)/3)]"
>
  <div className="w-full flex flex-col items-start">
    <Image
      src={member.img}
      alt={member.name}
      width={350}
      height={550}
      className="w-full h-[450px] object-cover rounded-xl mb-4"
    />
    <h3 className="text-3xl font-semibold text-[#252525]">{member.name}</h3>
    <p className="text-[16px] text-[#F05A28] font-medium mt-1">{member.role}</p>
  </div>
</Link>
  ))}


</div>

        </div>
      </div>
    </>
  );
}
