"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Button from "../common/Button";

export default function Blog() {
const blogPosts = [
  {
    id: 1,
    slug: "vertical-drama-cost-uk",
  title: "How Much Does a Vertical Drama Cost in the UK? (2026 Guide)",
  description:
    "Discover the real cost of producing a vertical drama in the UK. Learn pricing, budget breakdowns, and key factors affecting production from pre to post.",
  image: "/images/newinsights102.png",
    featured: true,
  },
  {
    id: 2,
     slug: "why-london-the-ultimate-backdrop-for-microdramas",
  title: "The Vertical Revolution: Why London is the Ultimate Backdrop for Microdramas",
  description:
    "If you're looking for a city that naturally fits a 9:16 frame, there is no better stage than London.",
  image: "/images/newinsights101.jpg",
    featured: false,
  },
  {
    id: 3,
  slug: "the-14-billion-revolution-why-vertical-microdramas-are-eating-hollywoods-lunch",
  title: "The $14 Billion Revolution: Why Vertical Microdramas are Eating Hollywood's Lunch",
description:
    "For decades, the 'Golden Age of Television' was defined by cinema runs, sprawling seasons, and the centre of our living room TVs. But as we move through 2026, the screen in your pocket has officially staged an uprising.",
  image: "/images/insights/blog19.jpg",
  featured: false,
  },
];


  return (
    <div
      className="mx-auto w-full flex-col justify-between items-start bg-contain bg-center bg-no-repeat bg-black"
      style={{ backgroundImage: "url('/images/blog-section-bg.webp')" }}
    >
      {/* Header Section */}
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-20 sm:flex justify-between items-start gap-20 px-6">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-white mt-4 font-semibold font-DM_Sans text-xl sm:text-[clamp(2rem,2.5vw,1.25rem)]"
          >
            <span className="text-[#F05A28] align-baseline relative -top-[0.2em]">.</span>{" "}
            Blog
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-grotesk font-bold text-4xl sm:text-6xl leading-tight max-w-4xl"
          >
            Sea Star Productions
            <br />
            Insights & Stories<span className="text-[#F05A28]">.</span>
          </motion.h1>
        </div>
        <div className="flex flex-col gap-4 justify-center sm:items-end">
          <p className="text-white text-lg max-w-xl pt-10">
            Explore industry trends, expert
            <br />
            perspectives, and creative journeys
            <br />
            that bring ideas to life.
          </p>
        </div>
      </div>

      {/* Blog Cards Section */}
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-12 sm:pb-60 pb-10 px-6">
        <div className="sm:flex justify-center items-center gap-5">
          {/* Featured Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col group w-full sm:w-[55%] pb-5 border-b border-[#6E6E73]"
          >
           <Link href={`/insights-detail/${blogPosts[0].slug}`} className="cursor-pointer">

              <div className="relative rounded-2xl overflow-hidden h-[500px]">
                <Image
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="mt-6">
                <span className="text-white font-medium font-inter text-2xl mb-3 leading-tight">
                  {blogPosts[0].title}
                </span>
                <p className="text-gray-300 font-inter text-base leading-relaxed">
                  {blogPosts[0].description}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Two Smaller Cards */}
          <div className="sm:flex self-start items-start justify-start w-full sm:w-[55%] gap-5">
            {blogPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                className="flex flex-col group cursor-pointer border-b pb-5 border-[#6E6E73]"
              >
              <Link href={`/insights-detail/${post.slug}`} className="cursor-pointer">

                  <div className="relative rounded-2xl overflow-hidden h-60">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="mt-4">
                    <span className="text-white font-bold font-inter text-xl mb-2 leading-tight">
                      {post.title}
                    </span>
                    <p className="text-gray-300 font-inter text-sm leading-relaxed">
                      {post.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="text-center sm:py-10">
           <Button text="Read more" href="/industry-insights" />
           </div>
      </div>
    </div>
  );
}
