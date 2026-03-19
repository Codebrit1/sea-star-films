"use client";
import { useState } from "react";
import Image from "next/image";

export default function GalleryGrid() {
const images = [
  "/images/newgallery/image01.jpg",
  "/images/newgallery/image02.jpg",
  "/images/newgallery/image03.jpg",
  "/images/newgallery/image04.jpg",
  "/images/newgallery/image05.jpg",
  "/images/newgallery/image06.jpg",
  "/images/newgallery/image07.jpg",
  "/images/newgallery/image08.jpg",
  "/images/newgallery/image09.jpg",
  "/images/newgallery/image10.jpg",
  "/images/newgallery/image11.jpg",
  "/images/newgallery/image12.jpg",
  "/images/newgallery/image13.jpg",
  "/images/newgallery/image14.jpg",
  "/images/newgallery/image15.jpg",
  "/images/newgallery/image16.jpg",
  "/images/newgallery/image17.jpg",
  "/images/newgallery/image18.jpg",
  "/images/newgallery/image19.jpg",
  "/images/newgallery/image20.jpg",
  "/images/newgallery/image21.jpg",
  "/images/newgallery/image22.jpg",
  "/images/newgallery/image23.jpg",
  "/images/newgallery/image24.jpg",
  "/images/newgallery/image25.jpg",
  "/images/newgallery/image26.jpg",
  "/images/newgallery/image27.jpg",
  "/images/newgallery/image28.jpg",
  "/images/newgallery/image29.jpg",
  "/images/newgallery/image30.jpg",
  "/images/newgallery/image31.jpg",
  "/images/newgallery/image32.jpg",
  "/images/newgallery/image33.jpg",
  "/images/newgallery/image34.jpg",
  "/images/newgallery/image35.jpg",
  "/images/newgallery/image36.jpg",
  "/images/newgallery/image37.jpg",
  "/images/newgallery/image38.jpg",
  "/images/newgallery/image39.jpg",
  "/images/newgallery/image40.jpg",
  "/images/newgallery/image41.jpg",
  "/images/newgallery/image42.jpg",
  "/images/newgallery/image43.jpg",
  "/images/newgallery/image44.jpg",
  "/images/newgallery/image45.jpg",
  "/images/newgallery/image46.jpg",
  "/images/newgallery/image47.jpg",
  "/images/newgallery/image48.jpg",
  "/images/newgallery/image49.jpg",
  "/images/newgallery/image50.jpg",
  "/images/newgallery/image51.jpg",
  "/images/newgallery/image52.jpg",
  "/images/newgallery/image53.jpg",
  "/images/newgallery/image54.jpg",
  "/images/newgallery/image55.jpg",
  "/images/newgallery/image56.jpg",
  "/images/newgallery/image57.jpg",
  "/images/newgallery/image58.jpg",
  "/images/newgallery/image59.jpg",
  "/images/newgallery/image60.jpg",
  "/images/newgallery/image61.jpg",
  "/images/newgallery/image62.jpg",
  "/images/newgallery/image63.jpg",
  "/images/newgallery/image64.jpg",
  "/images/newgallery/image65.jpg",
  "/images/newgallery/image66.jpg",
  "/images/newgallery/image67.jpg",
  "/images/newgallery/image68.jpg",
  "/images/newgallery/image69.jpg",
  "/images/newgallery/image70.jpg",
  "/images/newgallery/image71.jpg",
  "/images/newgallery/image72.jpg",
  "/images/newgallery/image73.jpg",
  "/images/newgallery/image74.jpg",
  "/images/newgallery/image75.jpg",
  "/images/newgallery/image76.jpg",
  "/images/newgallery/image77.jpg",
  "/images/newgallery/image78.jpg",
  "/images/newgallery/image79.jpg",
  "/images/newgallery/image80.jpg",
  "/images/newgallery/image81.jpg",
  "/images/newgallery/image82.jpg",
  "/images/newgallery/image83.jpg",
  "/images/newgallery/image84.jpg",
  "/images/newgallery/image85.jpg",
  "/images/newgallery/image86.jpg",
  "/images/newgallery/image87.jpg",
  "/images/newgallery/image88.jpg",
  "/images/newgallery/image89.jpg",
  "/images/newgallery/image90.jpg",
  "/images/newgallery/image91.jpg",
  "/images/newgallery/image92.jpg",
  "/images/newgallery/image93.jpg",
  "/images/newgallery/image94.jpg",
  "/images/newgallery/image95.jpg",
  "/images/newgallery/image96.jpg",
  "/images/newgallery/image97.jpg",
  "/images/newgallery/image98.jpg",
  "/images/newgallery/image99.jpg",
  "/images/newgallery/image100.jpg",
  "/images/newgallery/image101.jpg",
  "/images/newgallery/image102.jpg",
  "/images/newgallery/image103.jpg",
  "/images/newgallery/image104.jpg",
];


  
  const posterImagePaths = [
    "/images/gallery/img1.webp",
    "/images/gallery/img8.webp",
    "/images/gallery/img10.webp",
    "/images/gallery/img15.webp",
    "/images/gallery/img3.webp",
    "/images/gallery/img9.webp",
  ];


const posterImages = posterImagePaths;


const nonPosterImages = images;

  
  const videos = [
    "3VZ3WBQEQ-4",
    "6Ars96ufDMM",
    "Dg6XBO2ZMQY",
    "Ma3wZacti40",
    "YVQUu35bMHg",
    "gOj9eUSqhbs",
  ].map((id) => ({
    id,
    embedUrl: `https://www.youtube.com/embed/${id}?controls=0&modestbranding=1&rel=0&playsinline=1`,
  }));

  const [activeFilter, setActiveFilter] = useState<
    "all" | "videos" | "images" | "posters"
  >("all");

  const [visibleCount, setVisibleCount] = useState(18); // ⭐ LOAD 18 FIRST

  const getItems = () => {
    if (activeFilter === "videos") {
      return videos.map((video) => ({ type: "video", src: video.embedUrl }));
    }

    if (activeFilter === "posters") {
      return posterImages.map((src) => ({ type: "image", src }));
    }

    // IMAGES ONLY (NO POSTERS)
    const imgList = images.map((src) => ({ type: "image", src }));

    return imgList;
  };

  const allItems = getItems();

  // ⭐ LOAD-MORE LIMIT APPLY HERE
  const visibleItems = allItems.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 18);
  };

const [isModalOpen, setIsModalOpen] = useState(false);
const [currentIndex, setCurrentIndex] = useState(0);

const openModal = (index: number) => {
  setCurrentIndex(index);
  setIsModalOpen(true);
};

const closeModal = () => setIsModalOpen(false);

const showPrev = () => {
  setCurrentIndex((prev) => (prev === 0 ? allItems.length - 1 : prev - 1));
};

const showNext = () => {
  setCurrentIndex((prev) => (prev === allItems.length - 1 ? 0 : prev + 1));
};



return (
    <div className="bg-white py-20">
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-4">

        {/* FILTER BUTTONS */}
        <div className="flex sm:justify-start sm:items-center mb-10 w-full border-4 rounded-2xl border-[#E7EDEC] p-4 sm:p-6">
          <div className="bg-gray-100 rounded-full px-0.5 sm:px-4 py-2 flex gap-0 sm:gap-4">
            {["all", "videos", "images"].map((filter) => (
              <button
                key={filter}
            onClick={() => {
  setActiveFilter(filter as "all" | "videos" | "images" | "posters");
  setVisibleCount(18);
}}

                className={`sm:px-6 px-4  py-1 rounded-full font-medium transition ${
                  activeFilter === filter
                    ? "bg-black text-white"
                    : "text-black hover:bg-black hover:text-white"
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* GALLERY GRID */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-5 space-y-5">
          {visibleItems.map((item, index) => (
            <div key={index} className="break-inside-avoid rounded-xl overflow-hidden shadow-sm">
              {item.type === "image" ? (
                <Image
  onClick={() => openModal(index)}
  src={item.src}
  alt={`gallery image ${index + 1}`}
  width={600}
  height={900}
  className="w-full h-auto object-cover rounded-xl cursor-pointer"
/>

              ) : (
                <div className="w-full overflow-hidden rounded-xl">
                  <div className="relative w-full h-[500px]">
                    <iframe
                      src={`${item.src}&mute=1`}
                      className="absolute top-0 left-0 w-full h-full"
                      title={`video-${index}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        {visibleCount < allItems.length && activeFilter !== "videos" && (
          <div className="text-center mt-10">
            <button
              onClick={handleLoadMore}
              className="px-10 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>

      {isModalOpen && (
  <div
    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
    onClick={closeModal}
  >
    {/* Modal Content (click-stops-close) */}
    <div
      className="relative max-w-4xl w-full max-h-[90vh] border-4 border-orange-500 rounded-xl overflow-hidden bg-black"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Image */}
      <Image
        src={allItems[currentIndex].src}
        alt="modal-image"
        width={1200}
        height={1600}
        className="w-full h-auto object-contain max-h-[90vh]"
      />

      {/* Close Button */}
      <button
        className="absolute top-3 right-3 bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-xl"
        onClick={closeModal}
      >
        ×
      </button>

      {/* Arrows */}
      <button
        onClick={showPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/80 text-black rounded-full w-10 h-10 flex items-center justify-center text-2xl"
      >
        ‹
      </button>

      <button
        onClick={showNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/80 text-black rounded-full w-10 h-10 flex items-center justify-center text-2xl"
      >
        ›
      </button>
    </div>
  </div>
)}

    </div>
  );
}

