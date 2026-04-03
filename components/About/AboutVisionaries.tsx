"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const team = [
  { name: "Deniz Yıldız", role: "Founder and Executive Producer", img: "/images/team/deniz.webp", bio: "Founder and producer Deniz Yıldız is driving Sea Star Productions’ vision to make bold, cinematic vertical dramas that push storytelling into a new era." },
  { name: "Zeynep Yıldız", role: "Co-Founder, Producer and Casting", img: "/images/team/zeynep.webp", bio: "Zeynep Yildiz is the Co Founder and a Producer at Sea Star Productions, specialising in vertical drama and leading casting and creative development to deliver high quality, innovative storytelling for digital platforms." },
  { name: "Defne Turan", role: "Head of Production", img: "/images/team/defne.webp", bio: "Defne Turan, the Production Manager at Sea Star Productions. She brings creativity and logistical expertise to vertical video sets, leading location management and shaping the future of microdramas at Sea Star Productions." },
  { name: "Bethany Thomson", role: "Creative Lead", img: "/images/team/bethany.png", bio: "Bethany Thomson is Creative Lead at Sea Star Productions, driving the growth of vertical storytelling and inspiring the next generation of filmmakers while shaping how audiences engage with stories on mobile." },
  { name: "Jack Yuan", role: "Director", img: "/images/team/jack.webp", bio: "Jack specialises in the global vertical drama explosion by bridging Asian production efficiency with high end cinematic aesthetics and master level retention mechanics. A high impact director with 35+ series and 1.64 billion views." },
];

export default function AboutVisionaries() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.style.opacity = "1";
      titleRef.current.style.transform = "translateY(0)";
    }
    if (subtitleRef.current) {
      subtitleRef.current.style.opacity = "1";
      subtitleRef.current.style.transform = "translateY(0)";
    }
  }, []);

  // const scrollOneCard = (direction: "left" | "right") => {
  //   if (!carouselRef.current) return;
  //   const carousel = carouselRef.current;
  //   const visibleWidth = carousel.clientWidth;
  //   const gap = 24;
  //   const cardWidth = Math.floor((visibleWidth - gap * 2) / 3);
  //   const delta = direction === "left" ? -cardWidth - gap : cardWidth + gap;
  //   let target = carousel.scrollLeft + delta;
  //   const max = carousel.scrollWidth - carousel.clientWidth;
  //   if (target < 0) target = 0;
  //   if (target > max) target = max;
  //   carousel.scrollTo({ left: target, behavior: "smooth" });
  // };

  const scrollOneCard = (direction: "left" | "right") => {
  if (!carouselRef.current) return;

  const carousel = carouselRef.current;
  const scrollAmount = carousel.clientWidth * 0.9; // mobile friendly

  carousel.scrollBy({
    left: direction === "left" ? -scrollAmount : scrollAmount,
    behavior: "smooth",
  });
};

  return (
    <div
      className="mx-auto w-full sm:py-12 flex-col justify-between items-start bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/images/team-bg.webp')" }}
    >
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-4 sm:px-0 py-8">
        <div className="sm:flex justify-between items-start">
          <div>
            <p ref={subtitleRef} className="text-[#252525] mt-4 font-bold text-xl sm:text-[30px] opacity-0 translate-y-4 transition-all duration-800 ease-out">
              <span className="text-[#F05A28] relative -top-[0.2em]">.</span>Team
            </p>
            <h1 ref={titleRef} className="text-[#252525] font-bold text-4xl py-2 sm:py-0 sm:text-[50px] leading-tight max-w-4xl opacity-0 translate-y-4 transition-all duration-900 ease-out">
              The Visionaries<span className="text-[#F05A28]">.</span>
            </h1>
            <p className="text-[#252525] text-lg max-w-xl pt-3 font-semibold opacity-0 translate-y-4 transition-all duration-1000 ease-out delay-200">
              A team of creators, strategists, and visionaries shaping exceptional experiences.
            </p>
          </div>

          <div className="flex items-center gap-4 py-10">
            <button
              onClick={() => scrollOneCard("left")}
              aria-label="Scroll left"
              className="w-14 h-14 rounded-full bg-[#F05A28] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl"
            >
              <FiChevronLeft className="text-white text-4xl" />
            </button>
            <button
              onClick={() => scrollOneCard("right")}
              aria-label="Scroll right"
              className="w-14 h-14 rounded-full bg-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl"
            >
              <FiChevronRight className="text-white text-4xl" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scroll-smooth py-5 hide-scrollbar select-none"
          style={{ WebkitOverflowScrolling: "touch", scrollSnapType: "x mandatory" }}
        >
          {team.map((member, idx) => (
            <Link
              href="/visionaries"
              key={member.name}
              className="team-card shrink-0 flex flex-col items-start text-left bg-[#E6ECEB] p-6 rounded-3xl shadow-md cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 group"
              style={{
                flex: "0 0 calc((100% - 48px) / 3)",
                scrollSnapAlign: "center",
                minWidth: "300px",
                maxWidth: "420px",
              }}
            >
              <div className="w-full h-[300px] sm:h-105 relative mb-4 rounded-2xl overflow-hidden">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  style={{
                    objectFit: "cover",
                    animation: `unblur 1400ms ease-out ${300 + idx * 150}ms forwards`,
                  }}
                  className="rounded-2xl transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              <h3 className="text-2xl font-bold text-[#252525]">{member.name}</h3>
              <p className="text-lg text-[#F05A28] font-bold mt-2">{member.role}</p>
              <div className="w-full h-1 bg-gradient-to-r from-[#F05A28] to-transparent mt-4 mb-4 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              <p className="text-[15px] text-[#252525]/80 leading-relaxed">{member.bio}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Keyframe: removes blur once on load */}
      <style jsx>{`
        @keyframes unblur {
          from {
            filter: blur(12px);
          }
          to {
            filter: blur(0px);
          }
        }
      `}</style>
    </div>
  );
}