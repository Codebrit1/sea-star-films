"use client";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export default function Newsletter() {
  return (
    <section className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20">
      <div className="sm:mb-0 relative z-10 flex flex-col rounded-3xl py-20 justify-center items-center text-center h-full px-4 md:px-6 lg:px-8 bg-[url('/images/contact-bg.webp')] bg-cover bg-center bg-no-repeat">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white font-grotesk capitalize font-bold text-3xl sm:text-[70px] leading-tight"
        >
          Subscribe to our newsletter
          <br className="hidden sm:block"/> to Get Updates
          <span className="text-[#F05A28]">.</span>
        </motion.h1>
        <div className="max-w-2xl flex w-full items-center mt-10 border border-[#D4C8EC] rounded-full overflow-hidden cursor-pointer p-2 pr-4">
          <input
            type="email"
            placeholder="Enter Email Address"
            className="bg-transparent text-sm px-4 py-2 w-full text-white outline-none cursor-pointer"
            required
          />
          <span
            className="
                  relative px-2 sm:px-10 py-3 bg-[#F05A28] rounded-full
                  flex items-center justify-center gap-2
                "
          >Subscribe
            <FiArrowUpRight className="text-white text-xl" />
          </span>
        </div>
      </div>
    </section>
  );
}
