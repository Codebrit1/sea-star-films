"use client";
import { useEffect, useRef } from "react";
import Button from "../common/Button";
import LogoCarousel from "../common/LogoCarousel";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);
  const ioRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Respect user's reduced-motion preference
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Split text
    const titleSplit = new SplitType(titleRef.current!, {
      types: "words,chars",
    });
    const subtitleSplit = new SplitType(subtitleRef.current!, { types: "chars" });

    gsap.set([titleSplit.chars, subtitleSplit.chars], {
      y: 400,
      rotationX: -90,
      opacity: 0,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        // revert to avoid leaving extra markup
        titleSplit.revert();
        subtitleSplit.revert();
      },
    });

    if (!prefersReduced) {
      tl.to(titleSplit.chars, {
        y: 0,
        rotationX: 0,
        opacity: 1,
        duration: 1.6,
        stagger: 0.04,
        ease: "power4.out",
      })
        .to(
          subtitleSplit.chars,
          {
            y: 0,
            rotationX: 0,
            opacity: 0.85,
            duration: 1.4,
            stagger: 0.02,
            ease: "power4.out",
          },
          "-=1.2"
        )
        .to(
          buttonRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "back.out(1.6)",
          },
          "-=0.8"
        );
    } else {
      // Reduced motion: simple fade-in
      gsap.to([titleRef.current, subtitleRef.current, buttonRef.current], {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "none",
      });
    }

    // Animated underline (keeps working)
    const underline = underlineRef.current;
    if (underline) {
      const length = underline.getTotalLength();
      gsap.set(underline, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
      gsap.to(underline, {
        strokeDashoffset: 0,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }

    // Scroll-triggered transforms: scale video (GPU friendly)
    if (videoRef.current) {
      gsap.to(videoRef.current, {
        scale: 1.12, // subtle scale
        ease: "none",
        scrollTrigger: {
          trigger: "section[aria-label='Hero']",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }

    // Animate overlay (opacity / radial gradient tweak) instead of animating filter
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        // animate a very subtle overlay change (cheap: opacity/transform)
        opacity: 1,
        scrollTrigger: {
          trigger: "section[aria-label='Hero']",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // logo carousel par horizontal movement (keeps)
gsap.to(".logo-track", {
  xPercent: -18,          // try -18; adjust ± a few points if you want more/less travel
  ease: "none",
  scrollTrigger: {
    trigger: ".logo-carousel",
    start: "top bottom",
    end: "bottom top",
    scrub: 1.5,
  },
});


    // Cleanup function: kill all ScrollTriggers created by gsap
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
    };
  }, []);

  useEffect(() => {
    // Lazy-load video sources using IntersectionObserver
    const v = videoRef.current;
    if (!v) return;

    // If already loaded, nothing to do
    if (v.getAttribute("data-loaded")) return;

    const onIntersect: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Create <source> elements programmatically (better than innerHTML)
          if (!v.querySelector("source")) {
     

            const mp4 = document.createElement("source");
            mp4.src = "/video/HeroCompressed2.mp4"; // replace with your mp4 path
            mp4.type = "video/mp4";
            v.appendChild(mp4);

            // mark loaded so we don't append again
            v.setAttribute("data-loaded", "1");

            // load and attempt to play (autoplay may be blocked on some browsers)
            v.load();
            v.play().catch(() => {
              // autoplay failed (browser policy) — it's okay, it's background muted anyway
            });
          }
          observer.unobserve(v);
        }
      });
    };

    const io = new IntersectionObserver(onIntersect, {
      root: null,
      rootMargin: "300px 0px",
      threshold: 0.01,
    });
    io.observe(v);
    ioRef.current = io;

    return () => {
      io.disconnect();
      ioRef.current = null;
    };
  }, []);

  return (
    <section
      className="relative w-full min-h-[800px] sm:min-h-[1100px] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Video background - note: sources appended lazily by IntersectionObserver */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover video-bg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/hero-bg1.png" // replace with your optimized poster (webp/jpeg)
        aria-hidden="true"
      />

      {/* Overlay (animated opacity instead of CSS filter on video) */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-linear-to-b from-[rgba(0,0,0,0.15)] to-[#131313] opacity-100 pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center text-center h-full px-6">
        <div className="max-w-6xl w-full">
          <h1 className="mx-auto">
            <div
              className="flex items-end justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-12"
              style={{ lineHeight: 1 }}
            >
              <span
                className="sea text-white font-grotesk font-bold"
                style={{
                  fontSize: "125px",
                  letterSpacing: "0.1em",
                  display: "inline-block",
                  lineHeight: 1,
                }}
              >
                SEA
              </span>

              <span
                className="star inline-block relative text-white font-grotesk font-bold"
                style={{
                  fontSize: "125px",
                  letterSpacing: "0.1em",
                  lineHeight: 1,
                }}
              >
                STAR
                <svg
                  className="absolute left-0 w-full"
                  style={{ bottom: "-8px", pointerEvents: "none" }}
                  viewBox="0 0 200 30"
                  fill="none"
                  stroke="#F05A28"
                  strokeWidth="6"
                  preserveAspectRatio="none"
                >
                  <path
                    ref={underlineRef}
                    d="M5 20 C60 40, 140 0, 195 20"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>

            {/* Row 2: PRODUCTIONS */}
            <div className="mt-6 sm:mt-8">
              <span
                ref={titleRef}
                className="productions block text-white font-grotesk font-bold"
                style={{
                  fontSize: "clamp(4rem, 8vw, 8.5rem)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.03em",
                }}
              >
                PRODUCTIONS
              </span>
            </div>
          </h1>
        </div>

        <p
          ref={subtitleRef}
          className="text-white/80 mt-6 max-w-3xl mx-auto"
          style={{ fontSize: "clamp(1rem, 1.6vw, 1.25rem)", lineHeight: 1.5 }}
        >
         {/* Leading the Evolution of Vertical Drama Production in the UK */}
         Leading the Evolution of Vertical Drama Production in the UK and Turkey
        </p>

        <div ref={buttonRef} className="opacity-0 scale-0 mt-8">
          <Button text="Get In Touch" href="/contact" />
        </div>
      </div>
<div className="absolute bottom-10 w-full pt-3 logo-carousel">
  <div className="logo-track-wrapper">
    <div className="logo-track">
      <LogoCarousel />
    </div>
  </div>
</div>


      {/* Inline responsive tweaks */}
      <style>{`
        .video-bg {
          transform: translateZ(0);
          backface-visibility: hidden;
          will-change: transform;
        }
        @media (max-width: 640px) {
          .star svg { bottom: -6px; stroke-width: 5; }
          .sea, .star { font-size: clamp(2.4rem, 12vw, 4.2rem) !important; }
          .productions { font-size: clamp(2.6rem, 12vw, 5.2rem) !important; }
        }
        @media (min-width: 641px) and (max-width: 1024px) {
          .star svg { bottom: -7px; stroke-width: 5.5; }
        }
        /* Respect reduced motion: kill heavy transforms */
        @media (prefers-reduced-motion: reduce) {
          .video-bg, .logo-carousel, .productions, .sea, .star {
            transition: none !important;
            animation: none !important;
          }
        }

        /* --- Logo carousel layout fixes --- */
.logo-carousel { 
  overflow: visible;          /* allow visual overflow if needed */
  pointer-events: auto;
}

/* wrapper centers the track visually inside the full-width container */
.logo-track-wrapper {
  display:flex;
  justify-content:center;
  width:100%;
  overflow:visible;
}

/* make the inner track shrink-to-fit its content (no extra empty space)
   and ensure the LogoCarousel content sits inline horizontally */
.logo-track {
  display: inline-flex;      /* so it sizes to content */
  align-items: center;
  gap: 3.5rem;               /* adjust spacing between logos if you want */
  padding-inline: 1.25rem;   /* breathing room on left/right so first/last logos not clipped */
  width: max-content;        /* crucial: prevents the track from stretching to 100% leaving blank space */
  will-change: transform;
}

/* if LogoCarousel itself contains a track element, you may need to remove its left/right padding
   or adjust these selectors to target its internal track. */
.logo-track > * { 
  display: inline-flex;      /* helps if LogoCarousel renders a container element */
}

      `}</style>
    </section>
  );
}
