"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Button from "../common/Button";
import insights, { Insight } from "../data/insights";

export default function InsightBlogs() {
  const [visibleCount, setVisibleCount] = useState(6); // show 6 initially

  // Slice blogs dynamically
const sortedInsights = [...insights].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

const blogsToShow: Insight[] = sortedInsights.slice(0, visibleCount);

  const handleLoadMore = () => {
    if (visibleCount < insights.length) {
      setVisibleCount((prev) => prev + 6); // load 6 more
    }
  };

  return (
    <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-20 bg-white px-6">
      
      {/* BLOG GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogsToShow.map((blog, i) => (
          <Link key={blog.id} href={`/insights-detail/${blog.slug}`}>
            <motion.div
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
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-4 left-4 bg-[#F05A28] text-white text-xs px-4 py-1 rounded-full font-semibold">
                  {blog.featured ? "Featured" : "Insight"}
                </span>

                <div className="absolute top-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-md group-hover:bg-white transition">
                  <FiArrowUpRight className="text-[#F05A28] text-lg" />
                </div>
              </div>

              <div className="mt-5">
                <span className="font-inter font-medium text-2xl text-[#252525] leading-snug">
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

{visibleCount < insights.length && (
  <div className="flex items-center justify-center pt-14">
    <Button
      text="Load More"
      href="#"
      blackText
      onClick={(e) => {
        e.preventDefault(); // prevent page jump
        handleLoadMore();
      }}
    />
  </div>
)}

    </div>
  );
}
