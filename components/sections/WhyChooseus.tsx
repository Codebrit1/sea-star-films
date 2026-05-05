"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { FaMinus, FaPlus } from "react-icons/fa";
import AnimatedCounter from "./AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

const accordionsData = [
  { id: 1, number: "01", title: "Bringing Ideas to Life", description: "From concept to production we create cinematic vertical stories that make an impact. As a specialised micro drama production company we combine creative storytelling with professional film production standards by operating through our global hubs. This allows us to deliver world class vertical content with the elite crews and production scale required for high performance storytelling in any market." },
  { id: 2, number: "02", title: "Made For Vertical. Edited For Vertical.", description: "Unlike traditional production companies, we focus entirely on vertical drama production. Every project is shot and edited specifically for the 9:16 format, no cropping, no repurposing, just professional mobile-native storytelling." },
  { id: 3, number: "03", title: "Fast Turnarounds Without Compromise", description: "Our micro drama studio works within the fast timelines of modern digital productions while maintaining exceptional quality. We use industry-standard equipment and experienced crews with backgrounds in HETV and feature films." },
  { id: 4, number: "04", title: "Platform Ready Episodic Packs", description: "From script development to final delivery, we create platform-ready vertical drama series. Our catalogue also includes ready-to-license micro drama productions to ensure streaming platforms always have fresh and engaging content available." },
  { id: 5, number: "05", title: "Accent Ready Casting", description: "Based in London, our vertical drama production company has access to a wide talent pool of professional actors. We regularly cast performers with British, American, and European accents, ensuring productions connect with global audiences." },
];

export default function WhyChooseus() {
  const [activeId, setActiveId] = useState<number | null>(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  const toggleAccordion = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const subtitle = new SplitType(subtitleRef.current!, { types: "words" });
      const title = new SplitType(titleRef.current!, { types: "lines" });

      gsap.fromTo(subtitle.words, { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 1.4, ease: "power4.out", scrollTrigger: { trigger: subtitleRef.current, start: "top 80%" } });
      gsap.fromTo(title.lines, { y: 200, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 1.6, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 80%" } });

      document.querySelectorAll(".accordion-row").forEach((row, i) => {
        gsap.fromTo(row, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.2, delay: i * 0.1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 85%" } });
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.querySelectorAll(".accordion-row").forEach(row => {
      const isActive = row.getAttribute("data-active") === "true";
      gsap.to(row, { borderColor: isActive ? "#F05A28" : "#101010", duration: 0.8, ease: "power3.out" });
    });
  }, [activeId]);

  return (
    <div ref={sectionRef} className="mx-auto w-full py-20 flex-col justify-between items-start bg-cover bg-center" style={{ backgroundImage: "url('/images/whychooseus.webp')" }}>
      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full sm:py-20 sm:flex justify-between items-start">
        <div>
          <p ref={subtitleRef} className="text-white mt-4 font-semibold text-xl sm:text-[clamp(1.25rem,2.5vw,2rem)]">
            <span className="text-[#F05A28] align-baseline relative -top-[0.2em]">.</span> Choose Us
          </p>
          <h1 ref={titleRef} className="text-white font-medium text-4xl pt-2 sm:text-[clamp(4rem,6vw,5rem)] leading-tight max-w-4xl">
            Why Sea Star ?
          </h1>
        </div>
      </div>

      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full flex flex-col gap-4">
        {accordionsData.map((item) => {
          const isActive = activeId === item.id;
          return (
            <div
              key={item.id}
              data-active={isActive}
              className="accordion-row rounded-lg overflow-hidden border-2 transition-all duration-500 cursor-pointer"
              style={{ borderColor: isActive ? "#F05A28" : "#101010" }}
              onClick={() => toggleAccordion(item.id)}
            >
              {!isActive && (
                <div className="flex items-center">
                  <div className="shrink-0 w-24 flex items-center justify-center py-8 font-medium text-3xl text-[#F05A28]">
                    /{item.number}
                  </div>
                  <div className="flex-1 bg-[#202020] flex justify-between items-center px-6 py-8">
                    <span className="font-medium text-white text-xl sm:text-5xl">{item.title}</span>
                    <FaPlus className="text-white border-2 border-white p-1 text-2xl" />
                  </div>
                </div>
              )}

              {isActive && (
                <div className="flex items-start">
                  <div className="flex-1 bg-[#202020] px-6 py-8">
                    <div className="flex justify-between items-start mb-6">
                      <span className="font-medium text-white text-xl sm:text-5xl max-w-3xl">{item.title}</span>
                      <FaMinus className="text-white border-2 border-white p-1 text-2xl shrink-0 ml-4" />
                    </div>
                    <p className="text-gray-300 text-xl leading-relaxed max-w-3xl opacity-70" style={{ animation: "fadeIn 0.6s forwards" }}>
                      {item.description}
                    </p>
                  </div>
                  <div className="shrink-0 w-24 flex items-center justify-center py-8 font-medium text-3xl text-[#F05A28]">
                    /{item.number}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full flex flex-col gap-4 pt-8 sm:py-20">
        <AnimatedCounter />
      </div>
    </div>
  );
}
