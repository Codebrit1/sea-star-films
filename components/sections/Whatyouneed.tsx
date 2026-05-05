// components/sections/Whatyouneed.tsx
"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Image from "next/image";
import Button from "../common/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";

gsap.registerPlugin(ScrollTrigger);

export default function Whatyouneed() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftImgRef = useRef<HTMLDivElement>(null);
  const rightImgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const arrowsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(leftImgRef.current, {
        yPercent: -40,
        rotation: -8,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, scrub: 1 }
      });

      gsap.to(rightImgRef.current, {
        yPercent: -45,
        rotation: 10,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, scrub: 1.2 }
      });

      const title = new SplitType(titleRef.current!, { types: "chars,words,lines" });
      gsap.fromTo(title.chars, 
        { y: 400, opacity: 0, rotationX: -180 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          stagger: 0.03,
          duration: 2,
          ease: "power4.out",
          scrollTrigger: { trigger: titleRef.current, start: "top 80%" }
        }
      );

      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 100, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 2, delay: 0.8, ease: "elastic.out(1.2, 0.4)",
          scrollTrigger: { trigger: subtitleRef.current, start: "top 85%" }
        }
      );

      gsap.to(dotRef.current, {
        scale: 2,
        opacity: 1,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "power4.inOut",
        color: "#F05A28"
      });

      gsap.to(arrowsRef.current, {
        y: 30,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });

      gsap.fromTo(buttonRef.current,
        { opacity: 0, y: 100, scale: 0 },
        { opacity: 1, y: 0, scale: 1, duration: 2, delay: 1.2, ease: "elastic.out(1.7, 0.3)",
          scrollTrigger: { trigger: buttonRef.current, start: "top 90%" }
        }
      );

      gsap.to(buttonRef.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const btn = buttonRef.current?.querySelector("a, button") as HTMLElement;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.4,
      y: y * 0.4,
      scale: 1.2,
      boxShadow: "0 30px 60px rgba(240, 90, 40, 0.7)",
      duration: 0.6,
      ease: "power4.out"
    });
  };

  const handleMouseLeave = () => {
    const btn = buttonRef.current?.querySelector("a, button") as HTMLElement;
    if (!btn) return;
    gsap.to(btn, {
      x: 0,
      y: 0,
      scale: 1,
      boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
      duration: 1.4,
      ease: "elastic.out(1.6, 0.3)"
    });
  };

  return (
    <div ref={sectionRef} className="bg-[#101010] relative overflow-hidden py-20">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F05A28]/20 via-transparent to-transparent mix-blend-overlay" />
      </div>

      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-8 flex justify-between items-center relative">
        <div className="w-full flex items-center justify-center gap-5 relative">

          <div ref={leftImgRef} className="relative flex-1 z-0">
            <div className="relative w-[200%] -ml-[30%] aspect-[4/3] overflow-visible">
              <Image
                src="/images/left.webp"
                alt="Production scene"
                fill
                className="object-cover rounded-3xl shadow-2xl border-4 border-[#F05A28]/30"
                sizes="(max-width: 1400px) 100vw, 1400px"
                priority
              />
            </div>
          </div>

          <div className="text-center px-8 z-10 max-w-4xl">
            <div className="flex flex-col items-center justify-center">

              <div ref={arrowsRef} className="flex flex-col gap-3 mb-8">
                <FontAwesomeIcon
                  icon={faAnglesDown}
                  className="text-[#F05A28] text-7xl drop-shadow-[0_0_40px_rgba(240,90,40,0.8)] animate-bounce"
                />
              </div>

              <h2 ref={titleRef} className="text-white font-bold text-3xl sm:text-[clamp(3rem,5vw,4.5rem)] leading-tight">
                Tell Us What You Need
                <br className="hidden sm:block" />
                To Get Started<span ref={dotRef} className="text-[#F05A28]">.</span>
              </h2>

              <p ref={subtitleRef} className="text-gray-400 text-lg max-w-xl pt-10">
                Sea Star Productions is a London and Istanbul based micro drama production company and creative vertical drama studio specialising in cinematic vertical drama production for mobile audiences. We produce high quality short drama productions and vertical storytelling for global platforms, studios, and brands, bridging London’s creative DNA with Turkey’s massive production scale.
              </p>

              <div
                className="flex items-center justify-center pt-8"
              >
                <Button text="Get In Touch" href="/contact" />
              </div>
            </div>
          </div>

          <div ref={rightImgRef} className="relative flex-1 z-0">
            <div className="relative w-[200%] -ml-[25%] aspect-[4/3] overflow-visible">
              <Image
                src="/images/right.webp"
                alt="Creative process"
                fill
                className="object-cover rounded-3xl shadow-2xl border-4 border-[#F05A28]/30"
                sizes="(max-width: 1400px) 100vw, 1400px"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}