"use client";

import AboutHero from "@/components/About/AboutHero";
import WhoWeAre from "@/components/About/WhoWeAre";
import WhyChooseUs from "@/components/About/WhyChooseUs";
import FAQs from "@/components/sections/FAQs";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const instaGallery = [
 
  "/images/newgallery/image32.jpg",
 "/images/about/about2.jpg"
  
];

export default function About() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const showCount = 3;
  const autoplayIntervalMs = 3000;
  const [isPaused, setIsPaused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
const [modalIndex, setModalIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % instaGallery.length);
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? instaGallery.length - 1 : prev - 1
    );
  };

  // autoplay
  useEffect(() => {
    const id = setInterval(() => {
      if (!isPaused) next();
    }, autoplayIntervalMs);

    return () => clearInterval(id);
  }, [isPaused]);

  // compute 3 visible images sequentially
  const getVisible = () => {
    const result: string[] = [];
    for (let i = 0; i < showCount; i++) {
      const idx = (currentIndex + i) % instaGallery.length;
      result.push(instaGallery[idx]);
    }
    return result;
  };

  const visibleImages = getVisible();

  const openModal = (index: number) => {
  setModalIndex(index);
  setIsModalOpen(true);
};

const closeModal = () => {
  setIsModalOpen(false);
};

// Modal navigation
const showNext = () => {
  setModalIndex((prev) => (prev + 1) % instaGallery.length);
};

const showPrev = () => {
  setModalIndex((prev) =>
    prev === 0 ? instaGallery.length - 1 : prev - 1
  );
};

  return (
    <>
      <AboutHero />
      <WhoWeAre />
      <WhyChooseUs />

      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-5 px-4 sm:px-0">

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl md:text-2xl font-semibold text-white">Meet the Team</h3>

          <div className="flex items-center gap-4 py-10">
            <button
              onClick={prev}
              aria-label="Previous"
              className="w-14 h-14 rounded-full bg-[#F05A28] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl"
            >
              <FiChevronLeft className="text-white text-4xl" />
            </button>

            <button
              onClick={next}
              aria-label="Next"
              className="w-14 h-14 rounded-full bg-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl"
            >
              <FiChevronRight className="text-white text-4xl" />
            </button>
          </div>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
         
            <div
              
              className="w-full rounded-3xl overflow-hidden transition-opacity duration-500 sm:flex sm:gap-5"
            >
<Image
  src={"/images/about/about2.jpg"}
  alt="Team image"
  width={100}
  height={800}
  className="object-cover w-full sm:w-[50%] sm:h-[600px] cursor-pointer"
  onClick={() => openModal(1)}  
/>

<Image
  src={"/images/newgallery/image32.jpg"}
  alt="Team image"
  width={100}
  height={800}
  className="object-cover w-full sm:w-[50%] h-[400px] sm:h-[600px] cursor-pointer sm:pt-0 pt-10"
  onClick={() => openModal(0)}   
/>

            </div>
        
        </div>
      </div>

      {isModalOpen && (
  <div
    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
    onClick={closeModal}
  >
    <div
      className="relative max-w-4xl w-full max-h-[90vh] border-4 border-orange-500 rounded-xl overflow-hidden bg-black"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Large Image */}
      <Image
        src={instaGallery[modalIndex]}
        alt="modal-image"
        width={1200}
        height={1600}
        className="w-full h-auto object-contain max-h-screen"
      />

      {/* Close */}
      <button
        className="absolute top-3 right-3 bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-xl"
        onClick={closeModal}
      >
        ×
      </button>

      {/* Previous */}
      <button
        onClick={showPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/80 text-black rounded-full w-10 h-10 flex items-center justify-center text-2xl"
      >
        ‹
      </button>

      {/* Next */}
      <button
        onClick={showNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/80 text-black rounded-full w-10 h-10 flex items-center justify-center text-2xl"
      >
        ›
      </button>
    </div>
  </div>
)}


      <FAQs />
    </>
  );
}
