"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { question: "What is vertical drama production?", answer: "Vertical drama production is content filmed in a 9:16 format designed for mobile-first viewing. It includes vertical series production, mini-series, and short-form drama optimised for mobile audiences." },
  { question: "Why choose Sea Star as a vertical drama production company?", answer: "We are a dedicated vertical drama studio with expertise in vertical short drama production. Every project is crafted with cinematic quality, mobile-first storytelling, and fast delivery." },
  { question: "What types of projects can you produce?", answer: "We produce vertical mini series, vertical series production, branded content, and short-form vertical dramas tailored to platforms like TikTok, Instagram, and streaming services." },
  { question: "How long does a typical vertical drama project take?", answer: "Timelines vary depending on scope, but vertical short drama production and mini-series projects are usually delivered in 3–6 weeks, including filming and post-production." },
  { question: "Do you handle international projects?", answer: "Yes. Our vertical drama studio works with clients globally, managing casting, production, and post-production to deliver vertical drama productions for international audiences." },
];

export default function VerticalDramaFAQs() {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = new SplitType(titleRef.current!, { types: "lines,words" });
      const subtitle = new SplitType(subtitleRef.current!, { types: "words" });

      gsap.fromTo(title.words, { y: 300, rotationX: -90, opacity: 0 }, {
        y: 0, rotationX: 0, opacity: 1, stagger: 0.04, duration: 1.6, ease: "power4.out",
        scrollTrigger: { trigger: titleRef.current, start: "top 70%" }
      });

      gsap.fromTo(subtitle.words, { y: 150, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.03, duration: 1, delay: 0.2, ease: "power4.out",
        scrollTrigger: { trigger: subtitleRef.current, start: "top 80%" }
      });

      document.querySelectorAll(".faq-card").forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: 200, rotationX: -40 }, {
          opacity: 1, y: 0, rotationX: 0, duration: 1, delay: 0.1, ease: "power4.out",
          scrollTrigger: { trigger: card, start: "top 90%" }
        });
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.querySelectorAll(".faq-card").forEach(card => {
      const active = card.getAttribute("data-active") === "true";
      gsap.to(card, {
        borderColor: active ? "#F05A28" : "transparent",
        boxShadow: active ? "0 0 60px rgba(240,90,40,0.4)" : "0 4px 20px rgba(0,0,0,0.05)",
        backgroundColor: active ? "#FDFDFD" : "#F5F5F5",
        scale: active ? 1.02 : 1,
        duration: 0.3,
        ease: "power4.out"
      });

      const icon = card.querySelector("svg");
      if (icon) {
        gsap.to(icon, {
          rotation: active ? 180 : 0,
          scale: active ? 1.3 : 1,
          duration: 0.6,
          ease: "back.out(1.7)"
        });
      }
    });
  }, [openIndex]);

  return (
    <div ref={sectionRef} className="mx-auto sm:px-0 px-4 w-full flex-col justify-between items-start bg-gradient-to-b from-white via-[#FAFAFA] to-white overflow-hidden">
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-20 pb-40">
        <div className="text-center mb-20">
          <p ref={subtitleRef} className="text-[#252525] mt-4 font-bold text-xl sm:text-[30px] inline-block">
            <span className="text-[#F05A28] relative -top-[0.2em]">.</span>FAQ
          </p>
          <h1 ref={titleRef} className="text-[#252525] font-bold text-5xl sm:text-[80px] leading-tight mt-4">
            Questions? <br />Answered<span className="text-[#F05A28]">.</span>
          </h1>
          <p className="text-[#252525]/80 text-lg max-w-2xl mx-auto mt-8 font-medium">
            Everything you need to know about our vertical drama production services.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                data-active={isOpen}
                className="faq-card bg-[#F5F5F5] rounded-2xl overflow-hidden border-2 border-transparent transition-all duration-700 cursor-pointer group"
                onClick={() => toggleFAQ(index)}
              >
                <div className="px-8 py-7 flex justify-between items-center hover:bg-[#EEEEEE] transition-colors">
                  <h3 className="text-[#252525] font-bold text-xl sm:text-3xl pr-8 tracking-tight">
                    {faq.question}
                  </h3>
                  <svg className="w-8 h-8 text-[#F05A28] border-4 border-[#F05A28] rounded-full shrink-0 transition-all duration-500 group-hover:scale-110">
                    {isOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>

                <div className="overflow-hidden" style={{ height: isOpen ? "auto" : "0" }}>
                  <div className="px-8 pb-8 pt-2">
                    <p className="text-[#252525]/90 text-lg leading-relaxed max-w-4xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
