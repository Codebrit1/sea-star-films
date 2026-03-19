"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import type { Insight, Block } from "../data/insights";

interface Props {
  post: Insight;
  recent?: Insight[];
}

const PLATFORM_LINKS: Record<string, string> = {
  Douyin: "https://www.douyin.com/",
  Kuaishou: "https://www.kuaishou.com/new-reco",
  ReelShort: "https://www.reelshort.com/",
  DramaBox: "https://www.dramaboxdb.com/",
  GoodShort: "https://www.goodshort.com/",
  contact:"https://seastarfilm.com/contact"
};

function isPlatformWord(word: string): string | null {
  const key = Object.keys(PLATFORM_LINKS).find(
    (k) => k.toLowerCase() === word.toLowerCase()
  );
  return key ?? null;
}


function renderTextWithLinks(text: string, keyPrefix = ""): React.ReactNode {
  if (!text) return null;

 
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, idx) => {
 
    if (urlRegex.test(part)) {
      return (
        <a
          key={`${keyPrefix}-url-${idx}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#F05A28] hover:underline"
        >
          {part}
        </a>
      );
    }

 
    const platformNames = Object.keys(PLATFORM_LINKS).map((name) =>
      name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );
    const platformRegex = new RegExp(`\\b(${platformNames.join("|")})\\b`, "gi");

    
    const subParts: Array<string | { plat: string }> = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = platformRegex.exec(part)) !== null) {
      const idxStart = match.index;
      if (idxStart > lastIndex) {
        subParts.push(part.slice(lastIndex, idxStart));
      }
      subParts.push({ plat: match[0] });
      lastIndex = idxStart + match[0].length;
    }
    if (lastIndex < part.length) {
      subParts.push(part.slice(lastIndex));
    }

    if (subParts.length === 0) {
     
      return (
        <React.Fragment key={`${keyPrefix}-txt-${idx}`}>{part}</React.Fragment>
      );
    }

    return (
      <React.Fragment key={`${keyPrefix}-mixed-${idx}`}>
        {subParts.map((sp, sidx) => {
          if (typeof sp === "string") {
            if (!sp) return null;
            return (
              <React.Fragment key={`${keyPrefix}-s-${idx}-${sidx}`}>
                {sp}
              </React.Fragment>
            );
          } else {
            const platKey = isPlatformWord(sp.plat);
            if (!platKey) {
              return <span key={`${keyPrefix}-p-${idx}-${sidx}`}>{sp.plat}</span>;
            }
            const href = PLATFORM_LINKS[platKey];
            // Use external link for these
            return (
              <a
                key={`${keyPrefix}-p-${idx}-${sidx}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F05A28] hover:underline"
              >
                {sp.plat}
              </a>
            );
          }
        })}
      </React.Fragment>
    );
  });
}

export default function InsightDetailClient({ post, recent = [] }: Props) {
  if (!post) return null;

  return (
    <div>
      <section
        className="relative w-full min-h-[500px] sm:min-h-[700px] bg-[url('/images/gallery/gallery-bg.webp')] bg-cover bg-center"
      >
        <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-20 pt-48 sm:mb-0 relative z-10 flex flex-col justify-center items-start text-start h-full px-4 md:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-dmSans uppercase text-left font-semibold text-xl sm:text-[26px] leading-tight pt-12"
          >
            {post.date}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-grotesk uppercase font-bold text-4xl sm:text-[70px] leading-tight pt-2"
          >
            {post.title}
          </motion.h1>

          {post.featured && (
            <span className="bg-[#F05A28] text-white text-xl mt-4 px-6 py-2 rounded-full font-semibold">
              Featured
            </span>
          )}
        </div>
      </section>

      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-4 sm:px-0 relative text-left flex justify-start items-start">
        <div className="-mt-10 sm:-mt-[130px] mb-12 sm:w-[90%] px-0 sm:px-4">
          <Image
            src={post.image}
            alt={post.title}
            height={500}
            width={1000}
            className="rounded-3xl shadow-xl w-full h-[700px] object-cover"
          />
        </div>
      </div>

      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-0 sm:px-0 relative text-left flex justify-start items-start">
        <div className="mb-20 sm:w-[80%] px-4 sm:px-0">
          {post.blocks?.map((b: Block, idx: number) => {
            if (b.type === "p") {
              return (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: idx * 0.05 }}
                  className="text-[#6E6E73] font-dmSans text-left text-lg sm:text-[18px] leading-tight pt-4"
                >
                  {renderTextWithLinks(b.text, `p-${idx}`)}
                </motion.p>
              );
            }
            if (b.type === "h1" || b.type === "h2") {
              return (
                <motion.h2
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: idx * 0.05 }}
                  className="text-black font-grotesk font-medium text-xl sm:text-[40px] leading-tight pt-4"
                >
                  {b.text}
                </motion.h2>
              );
            }
            if (b.type === "ul") {
              return (
                <motion.ul
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: idx * 0.05 }}
                  className="list-disc ml-6 text-[#6E6E73] font-dmSans text-lg sm:text-[18px] leading-tight pt-4"
                >
                  {b.items.map((it, j) => (
                    <li key={j} className="pt-2">
                      {renderTextWithLinks(it, `li-${idx}-${j}`)}
                    </li>
                  ))}
                </motion.ul>
              );
            }
            return null;
          })}
        </div>
      </div>

      {/* Recent Insights */}
      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20 bg-white">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-black font-grotesk font-bold text-4xl sm:text-[65px] leading-tight max-w-4xl"
          >
            Recent Insights<span className="text-[#F05A28]">.</span>
          </motion.h2>
        </div>

        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pt-10">
            {recent.map((blog, i) => (
              <Link key={blog.id} href={`/insights-detail/${blog.slug}`}>
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="w-full border-b-2 border-[#6e6e73da] pb-6 pt-7"
                >
                  <div className="relative rounded-2xl overflow-hidden h-[440px] group">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover w-[400px] h-[600px] transition-transform duration-700 group-hover:scale-105"
                    />

                    {blog.featured && (
                      <span className="absolute top-4 left-4 bg-[#F05A28] text-white text-xs px-4 py-1 rounded-full font-semibold">
                        Featured
                      </span>
                    )}

                    <div className="absolute top-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-md group-hover:bg-white transition">
                      <FiArrowUpRight className="text-[#F05A28] text-lg" />
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="font-Inter font-medium text-2xl text-[#252525] leading-snug">
                      {blog.title}
                    </span>

                    <p className="text-gray-500 text-[18px] font-dm leading-relaxed mt-2">
                      {blog.description}
                    </p>

                    <p className="text-[#252525] text-[18px] font-semibold mt-3">
                      {blog.date}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
