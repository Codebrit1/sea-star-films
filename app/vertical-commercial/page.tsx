"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function VertialCommercial() {
  return (
    <>
      <section className="relative w-full min-h-[500px] sm:min-h-[500px] items-end flex justify-center bg-[url('/images/services/services-bg.webp')] bg-cover bg-center">
        <div className="max-w-[1340px] mx-auto w-full relative z-10 flex flex-row justify-center items-center h-full px-4 md:px-4 lg:px-4 py-20">
          <div className="w-full sm:max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-white font-bold text-4xl text-center sm:text-[70px] pb-10 leading-tight uppercase"
            >
              Vertical Commercials Productions
            </motion.h1>
          </div>
        </div>
      </section>

      <div className="max-w-[1340px] mx-auto w-full px-4 sm:px-0 pt-11 gap-12 sm:flex justify-between items-start">
            <div className="w-full rounded-2xl overflow-hidden">
            <video
              src="/video/Montagevideo.mp4"
              className="w-full h-[850px] object-cover rounded-2xl"
              height={550}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[#252525] font-bold text-3xl py-6 sm:py-5 sm:text-[65px]"
          >
            Vertical Commercial Production, done right
            <span className="text-[#F05A28]">.</span>
          </motion.h1>
          <p className="text-[#6E6E73] text-lg max-w-xl sm:pt-3 font-semibold">
            Your brand deserves more than a banner. <br />
            It deserves a story. 
            <br />
            We produce cinematic, story led vertical content that emotionally
            connects with today’s mobile native audience. These short form
            microdramas don’t just promote; they entertain, engage, and build
            lasting brand memory. Vertical commercial production with narrative
            at its heart.
            <br /> <br />
            Each film is tailored for{" "}
            <span className="text-[#F05A28] underline">
              <a
                href="https://www.tiktok.com/@seastarproductionuk"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
              ,{" "}
              <a
                href="https://www.instagram.com/seastarproductionuk/reels/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram Reels
              </a>
              ,{" "}
              <a
                href="http://youtube.com/shorts/Dg6XBO2ZMQY"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube Shorts
              </a>
            </span>
            , and other mobile first platforms, blending product presence into
            compelling narratives.
          </p>

          <div className="mt-2 flex flex-col gap-4 max-w-xl">
            {[
              "Episodic micro stories that elevate brand identity",
              "Native vertical storytelling crafted for mobile feeds",
              "Performance optimised formats with cinematic quality",
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="shrink-0 w-6 h-6 rounded-full bg-white border-2 border-[#F05A28] flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#F05A28"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-[#6E6E73] font-semibold text-lg">
                  {text}
                </span>
              </div>
            ))}
          </div>

          <div className="w-full sm:flex justify-start items-center gap-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-black font-Inter font-bold text-2xl sm:text-[32px] leading-tight my-12"
            >
              Head to our Contact Us <br className="hidden sm:block"/>
              page to get the ball rolling
              <span className="text-[#F05A28]">.</span>
            </motion.p>
            <Link href="/contact">
            <div className="bg-amber-600 rounded-4xl p-3 max-w-[50px] sm:max-w-full">
              <FiArrowUpRight className="text-white text-3xl sm:text-4xl" />
             
            </div>
             </Link>
          </div>
        </div>

      </div>
                    <div className="max-w-[1340px] sm:pt-14 sm:pb-28 mx-auto w-full sm:py-5 sm:flex items-center justify-center px-4 sm:px-0">
        <video
          src="/video/microdrama-set-montage.MP4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full aspect-video rounded-2xl object-cover"
        ></video>
      </div>

     
    </>
  );
}
