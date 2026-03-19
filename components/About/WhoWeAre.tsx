"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import AboutAnimtedCounter from "./AboutAnimatedCounter";

export default function WhoWeAre() {
  return (
    <div className="bg-[#E7EDEC]">
      {/* TOP SECTION */}
      <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-4 sm:px-0 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        
        {/* LEFT CONTENT */}
        <div className="flex flex-col">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-[#252525] font-bold text-xl sm:text-[30px]"
          >
            Sea Star Productions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[#252525] font-bold text-4xl sm:text-[65px] leading-[1.05] mt-1"
          >
            Who We Are<span className="text-[#F05A28]">.</span>
          </motion.h1>

          {/* TEXT UPDATED */}
          <p className="text-[#6E6E73] text-[19px] leading-[1.75] font-semibold mt-6 max-w-none">
            Sea Star Productions is a London based film Vertical Production
            Company driven by bold storytelling and visual innovation.
          </p>

          <p className="text-[#6E6E73] text-[19px] leading-[1.75] font-semibold mt-5 max-w-none">
            Our roots are in high end cinema, television, and global campaigns.
            We’ve worked with visionary directors, writers, and creatives across
            feature films, series, and digital platforms. Now, we channel that
            experience into vertical storytelling, where attention is earned in
            seconds, and stories must hit deep, fast.
          </p>

          <p className="text-[#6E6E73] text-[19px] leading-[1.75] font-semibold mt-5 max-w-none">
            But we’re more than a production company. We’re a creative community.
            Our Vertical Production Company builds stories that move fast, stay
            memorable, and lead the shift in how the world watches.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-end">
          <Image
            src="/images/about/about2.jpg"
            
            alt="Sea Star"
            width={520}
            height={720}
            className="w-full max-w-[720px] h-auto object-cover rounded-4xl"
            priority
          />
        </div>
      </div>

      {/* COUNTER SECTION */}
      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20">
        <AboutAnimtedCounter />
      </div>
    </div>
  );
}
