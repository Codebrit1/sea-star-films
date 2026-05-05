"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: "Vertical Drama Production",
    description:"We specialise in high performing story led microdramas and vertical content tailored to your platform’s needs and audience trends. Operating through our London and Istanbul hubs, we provide end to end support from casting and filming to post production to deliver polished mobile first content that engages and entertains global audiences.",
    image: "/images/services1.webp",
    video: "/video/Vertical-Drama-Productions.MOV",
    link: "/vertical-drama",
  },
  {
    id: 2,
    title: "Branded Microdrama",
    description:"We produce high end 9:16 episodic series for brands and platforms delivered as an end to end campaign ready package. Operating across We transform premium vertical drama into high impact digital assets engineered for global engagement and executed with local expertise in both territories",
    image: "/images/140.png",
    link: "/branded-microdrama",
  },
  {
    id: 3,
    title: "Line Production",
    description:
      "Sea Star Productions is a trusted UK line production partner for global studios and producers. Our team provides seamless production support, experienced crews, and professional workflows for international productions filming in the UK.",
    image: "/images/services3.webp",
    link: "/line-production",
  },
  {
    id: 4,
    title: "Licensing & Content Partnership",
    description:
      "Our vertical drama studio offers a growing catalogue of original and curated micro dramas and short drama productions from leading creators and platforms. We partner with studios and streaming platforms to deliver premium vertical content ready for global distribution.",
    image: "/images/services/licensing.jpg",
    link: "/licensing-content",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-subtitle",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: { trigger: ".services-subtitle", start: "top 80%" },
        }
      );

      gsap.fromTo(
        ".services-title",
        { y: 180, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.6,
          ease: "power4.out",
          scrollTrigger: { trigger: ".services-title", start: "top 80%" },
        }
      );

      document.querySelectorAll(".service-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 200 },
          {
            opacity: 1,
            y: 0,
            duration: 1.6,
            delay: i * 0.15,
            ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    slider.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      slider.classList.add("cursor-grabbing");
    });

    slider.addEventListener("mouseleave", () => {
      isDown = false;
    });

    slider.addEventListener("mouseup", () => {
      isDown = false;
    });

    slider.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    });
  }, []);

  return (
    <div ref={sectionRef}>
      <div className="sm:px-0 px-4 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-20 sm:flex justify-between items-start bg-white overflow-hidden">
        <div>
          <p className="services-subtitle text-black mt-4 font-semibold text-xl">
            <span className="text-[#F05A28] relative -top-[0.2em]">.</span>{" "}
            Services
          </p>

          <h1 className="services-title text-black font-bold text-4xl sm:text-[clamp(4rem,6vw,5rem)] leading-tight max-w-4xl">
            What We Do <span className="text-[#F05A28]">.</span>
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[#6E6E73] text-lg max-w-xl pt-10">
            We specialise in cinematic vertical drama production built for mobile-first audiences. From concept to final delivery, our micro drama studio develops engaging vertical stories engineered for audience impact and global distribution.
          </p>

          <Link href="/services">
            <p className="text-[#F05A28] text-lg font-semibold cursor-pointer hover:underline">
              View All Services
            </p>
          </Link>
        </div>
      </div>

      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-28 bg-white">
        <div
          ref={scrollRef}
          className="flex gap-2 sm:gap-8 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab horizontal-scroll sm:mx-0 mx-3"
        >
          {services.map((service, index) => {
            const isActive = activeId === service.id;
            
            return (
              <div
                key={service.id}
                className="service-card relative rounded-2xl overflow-hidden h-[550px] cursor-pointer group min-w-[370px] sm:min-w-[380px] lg:min-w-[420px] snap-start flex-shrink-0"
                style={{ transform: "translateZ(0)" }}
                onClick={() => setActiveId(isActive ? null : service.id)}
              >
                {index === 0 && service.video ? (
                  <video
                    src={service.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={service.image}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-all duration-500" />

                <div className="service-badge absolute top-5 left-5 bg-[#F05A28] text-white text-sm px-5 py-2 rounded-full font-bold shadow-xl">
                  Service
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white z-10 transition-all duration-500 max-w-[350px] group-hover:max-w-[500px]">
                  <Link href={service.link}>
                    <h3 className="font-bold text-3xl mb-1 drop-shadow-2xl transition-colors duration-300 group-hover:text-[#F05A28]">
                      {service.title}
                    </h3>
                  </Link>

                  <span className="block text-xs text-gray-300 sm:hidden mb-2">
                    Tap to read more
                  </span>

                  <p className={`text-base text-gray-200 leading-relaxed overflow-hidden transition-all duration-500 ${
                    isActive ? "max-h-96" : "max-h-[60px] group-hover:max-h-96"
                  }`}>
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
