"use client";

import { useState } from "react";
import Image from "next/image";
import { FaFilm } from "react-icons/fa";

const filters = ["projects", "images", "videos", "all"] as const;
type Filter = (typeof filters)[number];

type ProjectLink = {
  title: string;
  url: string;
};

type Talent = {
  id: number;
  name: string;
  role: string;
  image: string;
  imdb: string | null;
  projectLinks?: ProjectLink[]; // optional multiple project links
  bio: string;
  tags: string[];
  gallery: string[]; // projects gallery
  images?: string[]; // optional separate images (currently empty or with items)
   videos?: string[]; 
};

export default function PreviousWork() {
  const works: Talent[] = [
    {
      id: 1,
      name: "Andrea M. Catinella",
      role: "Director",
      image: "/images/directors/director1.webp",
      imdb: "https://www.imdb.com/name/nm12256037/",
      bio: `Andrea M. Catinella is a London-based director with experience ranging from feature films to vertical productions.
He studied filmmaking at MET Film School, Raindance, and the National Film and Television School in the UK. In 2024, he won Best Short Film at the London Independent Film Festival.
Since November 2024, Andrea has directed 7 vertical productions for ShortMax and Shorten, spanning genres from romantic comedy and fantasy to thriller and action.
Over the past two years, Andrea has directed 7 feature films. Some received theatrical releases in Europe and overseas, while others are currently available on platforms such as Apple TV, Sky Store and Amazon.`,
      tags: ["Cologne development", "Casting & Talent"],
      gallery: [
        "/images/directors/director1.1.webp",
        "/images/directors/director1.2.webp",
        "/images/directors/director1.3.webp",
        "/images/directors/director1.4.webp",
        "/images/directors/director1.5.webp",
      ],
      // you asked to add one image into images array for the first director
     images: [
  "/images/directors/bts1.jpeg",
  "/images/directors/bts2.jpeg",
  "/images/directors/bts3.jpeg",
  "/images/directors/bts4.jpeg",
  "/images/directors/bts5.jpeg",
  "/images/directors/bts6.jpeg",
  "/images/directors/bts7.jpeg",
  "/images/directors/bts8.jpeg",
  "/images/directors/bts9.jpeg",
  "/images/directors/bts10.jpeg",
  "/images/directors/bts11.jpeg",
  "/images/directors/bts12.jpeg",
],

    },
    {
      id: 2,
      name: "Thalia Kent Egan",
      role: "Director",
      image: "/images/directors/director2.webp",
      imdb: null,
      bio: `Thalia has directed 4 Vertical Dramas and has produced 10.
Thalia is extremely well-versed in the fast paced, high drama demands of the projects.
She always strives to push the project to feel new, entertaining and dynamic. She focuses on the character arc of the main characters to ensure that the audience is invested from the beginning and stays hungry for more.
Thalia ensures that the luxurious locations are well-represented and properly showcased whilst also making sure that every party scene feels lively and energetic and the actors deliver performances that really get the blood pumping.
Thalia also has a background in intimacy coordination and she always works hard to make sure the intimate scenes are sexy, provocative and comfortable for the actors.`,
      tags: ["Cologne development", "Casting & Talent"],
      gallery: [
        "/images/directors/director2.1.webp",
        "/images/directors/director2.2.webp",
        "/images/directors/director2.3.webp",
        "/images/directors/director2.4.webp",
      ],
      images: [
  "/images/directors/bts13.jpeg",
  "/images/directors/bts14.jpeg",
  "/images/directors/bts15.jpeg",
  "/images/directors/bts16.jpeg",
  "/images/directors/bts17.jpeg",
  "/images/directors/bts18.jpeg",
  "/images/directors/bts19.jpeg",
  "/images/directors/bts20.jpeg",
  "/images/directors/bts21.jpeg",
  "/images/directors/bts22.jpeg",
  "/images/directors/bts23.jpeg",
  "/images/directors/bts24.jpeg"
],

    },
//     {
//       id: 3,
//       name: "Scott Di Lalla",
//       role: "Director",
//       image: "/images/directors/director3.webp",
//       imdb: "https://www.imdb.com/name/nm2010464/",
//       bio: `Scott has 16+ years in the industry.
// Scott directs and produces vertical short form dramas built for mobile audiences, with recent projects on FlareFlow, Drama Wave, ShortMax, and ShotShort.
// He takes a hands-on approach to everything from performance and shot design to post workflow, and has carved out a strong niche in this fast growing microdrama space.
// With 16+ years in the industry, Scott has built a career telling bold, character driven stories.
// He is best known for Choppertown, the cult biker doc turned global brand, and Bike & Builder on Prime, projects that’ve reached millions across YouTube, Facebook, TikTok, and Instagram.`,
//       tags: ["Cologne development", "Casting & Talent"],
//       gallery: [
//         "/images/directors/director3.1.webp",
//         "/images/directors/director3.2.webp",
//         "/images/directors/director3.3.webp",
//         "/images/directors/director3.4.webp",
//         "/images/directors/director3.5.webp",
//       ],
//       images: [],
//     },
    {
      id: 3,
      name: "Danny Farber",
      role: "Director",
      image: "/images/directors/director31.webp",
      imdb: "https://www.imdb.com/name/nm6211998/",
           projectLinks: [
        {
          title: "Website",
          url: "https://www.sirdannyfarber.com/",
        },
        
      ],
      bio: `Since 2023, Farber has directed over twenty feature-length vertical dramas for various platforms including (but not limited to) ReelShort, Dramabox, Goodshort, Dramapops, KalosTV, etc. Farber works as a director on these vertical micro-dramas across the world. He has directed in Los Angeles, Istanbul, London, and Vancouver. Additionally, he wrote, directed, and starred in the award winning short film "Thoughts and Prayers," executive produced by Amy Poehler.
Danny Farber is a director, actor, writer, and producer born and raised in Chicago, IL. With over a decade in the entertainment industry, Farber's diverse filmmaking portfolio includes vertical dramas, music videos, commercials, narrative projects, and branded content. Farber has a home base in Los Angeles, California but considers himself “globally local” after having found success working in various international markets as a director and actor.
Farber has worked with countless big name brands and corporations, such as (but not limited to) Marvel, NBC, 20th Century Fox, Paramount, Universal Music Group, Warner Records, and Chance the Rapper. Over the course of his career, his projects have garnered tens of millions of views across all social platforms. His work has been honored at various film festivals having won awards such as Best Director, Best Dark Comedy, Best Short Film, and Best Supporting Actor.`,
      tags: ["Cologne development", "Casting & Talent"],
gallery: [
  "/images/directors/director31.1.jpg",
  "/images/directors/director31.2.jpg",
  "/images/directors/director31.3.jpg",
  "/images/directors/director31.4.jpg",
  "/images/directors/director31.5.jpg",
  "/images/directors/director31.6.jpg",
  "/images/directors/director31.7.jpeg",
  "/images/directors/director31.8.jpeg",
  "/images/directors/director31.9.jpeg",
  "/images/directors/director31.10.jpeg",
  "/images/directors/director31.11.jpeg",
  "/images/directors/director31.12.jpeg",
],

images: [
  "/images/bts/bts31.35.JPG",
  "/images/bts/bts31.36.JPG",
  "/images/bts/bts31.37.JPG",
  "/images/bts/bts31.38.JPG",
  "/images/bts/bts31.39.JPG",
  "/images/bts/bts31.40.JPG",
  "/images/bts/bts31.41.JPG",
  "/images/bts/bts31.42.JPG",
  "/images/bts/bts31.43.JPG",
  "/images/bts/bts31.44.JPG",
  "/images/bts/bts31.45.JPG",
  "/images/bts/bts31.46.JPG",

],
videos: [
    "/video/58.mp4",
    "/video/59.mp4",
    "/video/60.mp4",
    "/video/61.mp4",
  ],


    },
    {
      id: 4,
      name: "Ruari Chambers",
      role: "Director",
      image: "/images/directors/RUARI.jpg",
      imdb: "https://www.imdb.com/name/nm13944480/",
  
      bio: `Ruari Chambers is an award winning director who has been immersed in the vertical drama industry since it arrived in the UK. Ruari has consistently delivered top quality work for the biggest platforms in the industry, generating tens of millions across many platforms.
Through Ruari’s experience directing vertical drama, he has become specialised in filming passionate intimacy scenes, high emotion conflicts and large banquet scenes filled with heart racing dialogue.
"I believe there is a huge amount of potential in the vertical space, lots of room for exciting stories and innovation. I am committed to bringing better and better quality to this fresh and exciting medium, hoping to bring lots of amazing entertainment to the global audience.”`,
      tags: ["Cologne development", "Casting & Talent"],
gallery: [
  "/images/directors/director32.9.JPG",
  "/images/directors/director32.10.JPG",
  "/images/directors/director32.11.JPG",
  "/images/directors/director32.12.JPG",
  "/images/directors/director32.13.JPG",
  "/images/directors/director32.14.JPG",
  "/images/directors/director32.15.JPG",
  "/images/directors/director32.16.JPG",
  "/images/directors/director32.17.JPG",
],


images: [
  "/images/bts/bts32.7.JPG",
  "/images/bts/bts32.8.JPG",
  "/images/bts/bts32.9.JPG",
  "/images/bts/bts32.10.JPG",
  "/images/bts/bts32.11.JPG",
  "/images/bts/bts32.12.JPG",

],


    },
    {
      id: 5,
      name: "Dan Lowenstien",
      role: "Director",
      image: "/images/directors/director4.webp",
      imdb: null,
      bio: `Dan has spent the last year working in vertical drama.
He successfully completed 18 projects for platforms such as Reel Short (Pride & Prejudice), DramaBox (Mafia Obsession), Joy Reels (My Rookie Agent) currently number 6 in the world) and Irresistible CEO’s Dark desires for Shorten Drama produced by Sea Star Productions.
He uses his feature and TV directing experience to keep the production value & work within the tight constraints of vertical drama schedules.
Dan has gained a strong reputation within the vertical drama space being one of the first directors to shoot a vert in the UK and being called ‘King of Vertical drama in UK’ by VerticalDramaLove - a well known fan account for VD fans.
As well as being the chosen director to represent vertical drama in The Guardian newspaper, Dan is also due to sit on the Vertical Drama Awards panel as a judge and expert.`,
      tags: ["Cologne development", "Casting & Talent"],
      gallery: [
        "/images/directors/director4.1.webp",
        "/images/directors/director4.2.webp",
        "/images/directors/director4.3.webp",
        "/images/directors/director4.4.webp",
        "/images/directors/director4.5.webp",
        "/images/directors/director4.6.webp",
        "/images/directors/director4.7.webp",
        "/images/directors/director4.8.webp",
        "/images/directors/director4.9.webp",
      ],
      images: [],
    },
    {
      id: 6,
      name: "Can Özen",
      role: "Director",
      image: "/images/directors/director5.jpeg",
      imdb: "https://www.imdb.com/name/nm12155779/",
      // multiple project links added as requested
      projectLinks: [
        {
          title: "Situationship With My Billionaire Friend",
          url: "https://dramapops.co/watch/situationship-with-my-billionaire-friend",
        },
        {
          title: "Sold to the Mafia",
          url: "https://www.imdb.com/title/tt34863642/?ref_=mv_close",
        },
      ],
      bio: `Turkish filmmaker and director.
His work spans film, music videos, and the emerging format of vertical drama. Known for his emotionally resonant storytelling and visually dynamic style, Özen brings a fresh perspective to contemporary screen narratives.
He first gained recognition with projects such as Ozbi: Geceyi Anlatmis (2020), and has since established himself as a distinctive voice in digital-first storytelling. His vertical dramas, including My Billionaire Friend (2025) and Too Young to Love Me (2025), explore modern relationships and identity through a format designed for mobile audiences, blending cinematic quality with accessible, intimate storytelling.
Özen’s work often centres on themes of youth culture, love, and human connection, balancing heartfelt performances with striking visual design. Based in Istanbul, he continues to expand his repertoire across traditional film and innovative digital platforms, positioning himself as a director attuned to both the future of cinema and the immediacy of online storytelling.`,
      tags: ["Cologne development", "Casting & Talent"],
      gallery: [
        "/images/directors/director5.1.webp",
        "/images/directors/director5.2.webp",
        "/images/directors/director5.3.webp",
        "/images/directors/director5.4.webp",
        "/images/directors/director5.5.webp",
      ],
      images: [],
    },
  ];

  // create initial per-talent tab map (default "projects")
  const initialTabs = Object.fromEntries(
    works.map((w) => [w.id, "projects" as Filter])
  ) as Record<number, Filter>;

  const [activeTabs, setActiveTabs] =
    useState<Record<number, Filter>>(initialTabs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const setActiveTabFor = (talentId: number, tab: Filter) => {
    setActiveTabs((prev) => ({ ...prev, [talentId]: tab }));
  };

  const getFilteredGallery = (talent: Talent, activeTab: Filter) => {
    if (activeTab === "projects") {
      return talent.gallery ?? [];
    }

    if (activeTab === "images") {
      // separate images array — currently contains one image for the first director
      return talent.images ?? [];
    }

    if (activeTab === "all") {
      // Merge projects + images (avoid duplicates)
      const projects = talent.gallery ?? [];
      const images = talent.images ?? [];
      // simple merge, keep order: projects first, then images that are not already present
      const merged = [
        ...projects,
        ...images.filter((i) => !projects.includes(i)),
      ];
      return merged;
    }

    return [];
  };

  const handleImageClick = (src: string) => {
    setSelectedImage(src);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <>
      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20">
        <div className="max-w-7xl mx-auto">
          {works.map((talent) => {
            const activeTab = activeTabs[talent.id] ?? ("projects" as Filter);

            return (
              <div
                key={talent.id}
                className="bg-[#f8f8f8] rounded-2xl shadow-lg mt-20 p-8 border-4 border-[#d9d9d977]"
              >
                <div className="sm:flex gap-8">
                  {/* Left column */}
                  <div className="sm:w-[35%] flex flex-col justify-start gap-4">
                    <div className="w-full aspect-square relative rounded-2xl overflow-hidden mb-2">
                      <Image
                        src={talent.image}
                        alt={talent.name}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 35vw, 100vw"
                      />
                    </div>

                    <div>
                      <h2 className="text-3xl sm:text-4xl font-bold text-[#252525] mb-1">
                        {talent.name}
                      </h2>
                      <p className="text-[#6E6E73] font-normal text-2xl mb-3">
                        {talent.role}
                      </p>

                      {/* IMDb */}
                      {talent.imdb && (
                        <div className="mb-3">
                          <a
                            href={talent.imdb}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold inline-block mb-2"
                            style={{ color: "#F05A28" }}
                          >
                            IMDb Profile →
                          </a>

                          {/* projectLinks (if any) */}
                          {talent.projectLinks &&
                            talent.projectLinks.length > 0 && (
                              <div className="flex flex-col gap-2 mt-2">
                                {talent.projectLinks.map((pl, idx) => (
                                  <a
                                    key={idx}
                                    href={pl.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm font-medium underline"
                                    style={{ color: "#F05A28" }}
                                  >
                                    {pl.title} →
                                  </a>
                                ))}
                              </div>
                            )}
                        </div>
                      )}
                    </div>

                    <p className="text-[#6E6E73] text-base leading-relaxed max-h-56 overflow-auto mb-4">
                      {talent.bio.split("\n").map((line, idx) => (
                        <span key={idx}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </p>

                    <div className="flex flex-wrap gap-2 pb-4">
                      {talent.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#D9E5E3] text-[#252525] font-dmSans text-base rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right column */}
                  <div className="sm:w-[65%] bg-[#E7EDEC] p-4 rounded-2xl flex flex-col">
                    <div className="flex gap-2 mb-4 items-center">
                      <div className="bg-white p-2 flex rounded-xl items-center">
                        <FaFilm className="w-7 h-7 text-black" />
                      </div>
                      <div>
                        <h3 className="text-xl text-black font-semibold">
                          Previous Work
                        </h3>
                        <span className="text-gray-500 text-sm">Gallery</span>
                      </div>
                    </div>

                    {/* Filters (per-talent) */}
                    <div className="flex justify-start items-center w-full mb-4 border-4 rounded-2xl border-[#E7EDEC]">
                      <div className="flex flex-wrap gap-3 p-3">
                        {filters.map((filter) => (
                          <button
                            key={filter}
                            onClick={() => setActiveTabFor(talent.id, filter)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                              activeTab === filter
                                ? "bg-[#F05A28] text-white"
                                : "bg-gray-200 text-black"
                            }`}
                          >
                            {filter.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Images / Projects / All Tabs (per-talent) */}
                    {activeTab !== "videos" && (
                      <div className="w-full">
                        {getFilteredGallery(talent, activeTab).length === 0 ? (
                          <div className="w-full py-10 text-center text-gray-500 text-xl font-semibold">
                            No Image Found
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {getFilteredGallery(talent, activeTab).map(
                              (img, idx) => (
                                <button
                                  type="button"
                                  key={idx}
                                  className="aspect-[3/4] rounded-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer relative"
                                  onClick={() => handleImageClick(img)}
                                >
                                  <Image
                                    src={img}
                                    alt={`Work ${idx + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="(min-width: 1024px) 16vw, 33vw"
                                  />
                                </button>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    )}

{activeTab === "videos" && (
  <div className="w-full">
    {talent.videos && talent.videos.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-4 gap-4">
        {talent.videos.map((video, idx) => (
          <div
            key={idx}
            className="rounded-xl overflow-hidden bg-black
                       h-[260px] sm:h-[300px] lg:h-[340px]"
          >
            <iframe
              src={`${video}?autoplay=0&mute=1&controls=1&rel=0`}
              className="w-full h-full"
              allow="encrypted-media"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    ) : (
      <div className="w-full min-h-[180px] flex items-center justify-center">
        <p className="text-3xl sm:text-4xl font-semibold text-[#F05A28] text-center">
          COMING SOON
        </p>
      </div>
    )}
  </div>
)}


                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Image Modal */}
      {isModalOpen && selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] px-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute -top-10 right-0 text-white text-2xl"
              onClick={closeModal}
            >
              ✕
            </button>

            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-black">
              <Image
                src={selectedImage}
                alt="Selected work"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
