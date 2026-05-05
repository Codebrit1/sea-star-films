"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { question: "What services does Sea Star offer?", answer: "Sea Star Productions is a micro drama production company offering professional film and content services engineered for the modern digital landscape with bases in London and Istanbul. We specialise in cinematic vertical drama and branded microdramas tailored for mobile-first audiences, alongside comprehensive line production and licensing partnerships for platforms and brands. By operating through our international hubs, we deliver end to end production support that combines creative storytelling with high impact global distribution." },
  { question: "What is a vertical drama production?", answer: "A vertical drama production is filmed in a 9:16 format designed specifically for smartphone viewing. It follows the same storytelling principles as traditional television drama but is optimized for mobile audiences." },
  { question: "Why Sea Star?", answer: "As a production company operating across multiple cities, we collaborate with clients across the UK, Europe, and globally to provide seamless logistics and production support for international projects. We bridge the gap between creative vision and on the ground execution to deliver high end, mobile-first stories for any market." },
  { question: "How long does a typical project take?", answer: "Production timelines depend on the scope and format of the project. After an initial consultation, our micro drama production team provides a detailed schedule and delivery plan." },
  { question: "How can I get started with Sea Star?", answer: "You can get started by visiting the contact section of our website or emailing info@seastarfilm.com to discuss your project with our vertical drama production company." },
  { question: "Can you work on vertical content for social media?", answer: "Yes. Our micro drama studio specialises in vertical storytelling designed for mobile platforms including TikTok, Instagram Reels, and streaming apps." },
  { question: "Can you work with international clients?", answer: "Absolutely. As a UK-based vertical drama production company, we collaborate with clients across the UK, Europe, and globally, providing production and logistics support for international projects." },
];

export default function FAQs() {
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
    <div ref={sectionRef} className="mx-auto sm:px-0 px-4 w-full sm:pt-12 flex-col justify-between items-start bg-gradient-to-b from-white via-[#FAFAFA] to-white overflow-hidden">
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-20">
        <div className="text-center mb-20">
          <p ref={subtitleRef} className="text-[#252525] mt-4 font-bold text-xl sm:text-[30px] inline-block">
            <span className="text-[#F05A28] relative -top-[0.2em]">.</span>FAQ
          </p>
          <h1 ref={titleRef} className="text-[#252525] font-bold text-5xl sm:text-[80px] leading-tight mt-4">
            Questions? <br />Answered<span className="text-[#F05A28]">.</span>
          </h1>
          <p className="text-[#252525]/80 text-lg max-w-2xl mx-auto mt-8 font-medium">
            Still have questions? We've got you covered. Let's clear things up for you.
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
