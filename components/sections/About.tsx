"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  { id: 1, bg: "#FCDF38", img: "/images/work1.webp", video: "https://www.youtube.com/embed/gOj9eUSqhbs" },
  { id: 2, bg: "#F3F0E9", img: "/images/work21.webp", video: "https://www.youtube.com/embed/7k1iVSH6fYs" },
  { id: 3, bg: "#F3F0E9", img: "/images/work3.webp", video: "https://www.youtube.com/embed/Ma3wZacti40" },
  { id: 4, bg: "#F3F0E9", img: "/images/work4.webp", video: "https://www.youtube.com/embed/TEkoeBjRvHQ" },
  { id: 5, bg: "#F3F0E9", img: "/images/work5.webp", video: "https://www.youtube.com/embed/6Ars96ufDMM" },
  { id: 6, bg: "#F3F0E9", img: "/images/work6.webp", video: "https://www.youtube.com/embed/YVQUu35bMHg" },
  { id: 7, bg: "#F3F0E9", img: "/images/work7.jpg", video: "https://youtube.com/embed/9uzKrUcRVxI" },
{ id: 8, bg: "#F3F0E9", img: "/images/work8.jpg", video: "https://youtube.com/embed/apmQh73vGug" },
{ id: 9, bg: "#F3F0E9", img: "/images/work9.jpg", video: "https://youtube.com/embed/dt6FAEP8MiY" },
] as const;

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Auto-scroll only on desktop and when not hovered/playing
  useEffect(() => {
    if (isPlaying || isHovered || isMobile) return;

    const interval = setInterval(() => {
      if (!carouselRef.current) return;
      const carousel = carouselRef.current;
      const firstCard = carousel.children[0] as HTMLElement;
      const cardWidth = firstCard ? firstCard.offsetWidth + 32 : 457;

      const { scrollLeft, scrollWidth, clientWidth } = carousel;

      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, isHovered, isMobile]);

const scrollOneCard = (direction: "left" | "right") => {
  if (!carouselRef.current) return;

  const carousel = carouselRef.current;
  const firstCard = carousel.children[0] as HTMLElement;
  if (!firstCard) return;

  const cardWidth = firstCard.offsetWidth + 32;
  const maxScroll = carousel.scrollWidth - carousel.clientWidth;
  const current = carousel.scrollLeft;

  let target =
    direction === "right"
      ? current + cardWidth
      : current - cardWidth;

  // ✅ clamp instead of reset
  target = Math.min(Math.max(target, 0), maxScroll);

  carousel.scrollTo({
    left: target,
    behavior: "smooth",
  });
};


  const openVideo = (videoUrl: string) => {
    setIsHovered(true);

    const shouldAutoplay = !isMobile;
    const finalUrl = shouldAutoplay
      ? videoUrl.includes("?")
        ? `${videoUrl}&autoplay=1`
        : `${videoUrl}?autoplay=1`
      : videoUrl;

    setSelectedVideo(finalUrl);
    setIsPlaying(true);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    setIsPlaying(false);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const subtitle = new SplitType(subtitleRef.current!, { types: "words" });
      const title = new SplitType(titleRef.current!, { types: "lines" });

      gsap.fromTo(subtitle.words, { y: 200, rotationX: -100, opacity: 0 },
        { y: 0, rotationX: 0, opacity: 1, stagger: 0.06, duration: 1.2, ease: "power4.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });

      gsap.fromTo(title.lines, { y: 400, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.16, duration: 1.4, ease: "elastic.out(1.1, 0.35)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });

      document.querySelectorAll(".project-card").forEach((card, i) => {
        const chips = card.querySelectorAll(".chip");
        const bgAnim = card.querySelector(".bg-anim") as HTMLElement | null;
        const id = Number((card as HTMLElement).dataset.id);
        const originalBg = cards.find(c => c.id === id)?.bg || "#F3F0E9";
        const hoverYellow = "#FCDF38";

        gsap.fromTo(card,
          { opacity: 0, y: 200, rotationY: 30 },
          { opacity: 1, y: 0, rotationY: 0, duration: 1, delay: i * 0.08, ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 90%" } }
        );

        gsap.fromTo(chips,
          { y: 30, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.06, duration: 0.6, ease: "back.out(1.6)",
            scrollTrigger: { trigger: card, start: "top 88%" } });

        if (bgAnim) {
          gsap.set(bgAnim, { xPercent: -50, opacity: 0.95 });
        }

        // Only apply hover effects on desktop (non-mobile)
        if (!isMobile) {
          const enter = () => {
            if (bgAnim) gsap.to(bgAnim, { xPercent: 0, duration: 0.6, ease: "power3.out" });
            gsap.to(card, { backgroundColor: hoverYellow, duration: 0.35, ease: "power1.out" });
          };
          const leave = () => {
            if (bgAnim) gsap.to(bgAnim, { xPercent: 50, duration: 0.7, ease: "power3.in" });
            gsap.to(card, { backgroundColor: originalBg, duration: 0.5, ease: "power1.out" });
          };

          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);

          (card as any)._hoverEnter = enter;
          (card as any)._hoverLeave = leave;
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <>
      <div ref={sectionRef} className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-20 sm:flex justify-between items-center bg-white overflow-hidden">
        <div>
          <p ref={subtitleRef} className="text-black/80 mt-4 font-semibold font-DM_Sans text-xl sm:text-[clamp(2rem,2.5vw,1.25rem)]">Work Portfolio</p>
          <h1 ref={titleRef} className="text-black font-grotesk font-bold text-4xl sm:text-[clamp(4rem,6vw,5rem)] sm:leading-[75px] max-w-4xl">
            Our Previous <br /> Projects<span className="text-[#F05A28]">.</span>
          </h1>
          <p className="text-[#6E6E73] text-lg max-w-2xl mt-6 font-medium">
            Check out our portfolio of vertical short drama productions and vertical series production projects that have engaged audiences and delivered measurable results.
          </p>
        </div>

        <div className="flex items-center gap-4 sm:pt-0 pt-6">
          <button
            onClick={() => {
              setIsHovered(true);
              scrollOneCard("left");
            }}
            className="w-14 h-14 rounded-full bg-[#F05A28] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-2xl glow-button"
          >
            <FiChevronLeft className="text-white text-3xl" />
          </button>
          <button
            onClick={() => {
              setIsHovered(true);
              scrollOneCard("right");
            }}
            className="w-14 h-14 rounded-full bg-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-2xl"
          >
            <FiChevronRight className="text-white text-3xl" />
          </button>
        </div>
      </div>

      <div
        className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20 bg-white overflow-hidden relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={carouselRef}
          className="flex gap-8 overflow-x-auto overscroll-x-none scroll-smooth pb-6 hide-scrollbar select-none"
          style={{
            scrollSnapType: "x mandatory",
            paddingLeft: "1rem",
            paddingRight: "1rem",
          }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              data-id={card.id}
              onClick={() => openVideo(card.video)}
              className="project-card shrink-0 rounded-[26px] shadow-2xl relative cursor-pointer overflow-hidden p-4"
              style={{
                // On mobile: force yellow background for ALL cards
                // On desktop: use original card.bg
                backgroundColor: isMobile ? "#FCDF38" : card.bg,
                transformStyle: "preserve-3d",
                perspective: 2000,
                width: isMobile ? "calc(100vw - 2rem)" : "calc((100% - 64px) / 3)",
                scrollSnapAlign: "start",
              }}
            >
              <div
                className="bg-anim absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(90deg, rgba(240,90,40,0.12) 0%, rgba(252,223,56,0.12) 40%, rgba(255,255,255,0) 100%)",
                  mixBlendMode: "overlay",
                  transform: "translate3d(0,0,0)",
                }}
              />

              <div className="flex gap-2 p-4 z-10 relative">
                <span className="chip px-4 py-1 bg-white/90 backdrop-blur text-black rounded-full text-base font-medium shadow-2xl">Project</span>
                <span className="chip px-4 py-1 bg-white/90 backdrop-blur text-black rounded-full text-base font-medium shadow-2xl">Exclusive</span>
              </div>

              <div className="relative w-full h-[400px] lg:h-[520px] rounded-[20px] overflow-hidden mb-4 z-10">
                <Image
                  src={card.img}
                  alt="project"
                  fill
                  sizes="(max-width: 768px) calc(100vw - 2rem), 425px"
                  className="object-contain transition-all duration-300 rounded-4xl"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8 pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-[#F05A28] flex items-center justify-center animate-pulse">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div className="fixed inset-0 bg-black/95 z-[1000] flex items-center justify-center p-4 backdrop-blur-2xl" onClick={closeVideo}>
          <div className="relative bg-black rounded-3xl shadow-2xl max-w-5xl w-full overflow-hidden border-4 border-[#F05A28]/50" onClick={e => e.stopPropagation()}>
            <button onClick={closeVideo} className="absolute top-4 right-4 z-50 text-white bg-white/30 hover:bg-[#F05A28] backdrop-blur rounded-full p-5 transition-all hover:scale-110">
              <FiX size={36} />
            </button>
            <iframe src={selectedVideo} className="w-full aspect-video rounded-3xl" allow="autoplay; fullscreen" allowFullScreen />
          </div>
        </div>
      )}

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .project-card {
          transition: box-shadow 220ms ease, transform 220ms ease;
          will-change: transform;
        }
        .project-card:hover {
          box-shadow: 0 30px 60px rgba(0,0,0,0.12);
          transform: translateY(-4px);
        }

        @media (prefers-reduced-motion: reduce) {
          .project-card,
          .chip {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}