"use client";
import Button from "@/components/common/Button";
import LineProductionFAQs from "@/components/sections/LineProductionFAQs";
import Head from "next/head";
import { motion } from "framer-motion";
import Link from "next/link";


export default function lineProduction() {
  return (
    <>
      <Head>
        <title>Line Production Services UK | Film & TV Production Support UK</title>
        <meta name="description" content="Professional line production services in the UK for film, TV, and commercials. Budgeting, scheduling, crew, locations, and full production support across the UK." />
      </Head>
      <section className="relative w-full min-h-[500px] sm:min-h-[500px] items-end flex justify-center bg-[url('/images/services/services-bg.webp')] bg-cover bg-center">
        <div className="max-w-[1340px] mx-auto w-full relative z-10 flex flex-row justify-center items-center h-full px-4 md:px-4 lg:px-4 pt-40 py-20">
          <div className="w-full sm:max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-white font-bold text-4xl text-center sm:text-[70px] pb-10 leading-tight uppercase"
            >
          Line Production <br /> Services
            </motion.h1>
          </div>
        </div>
      </section>

      <div className="max-w-[1340px] mx-auto w-full px-4 sm:px-0 py-11 gap-12 sm:flex justify-between items-start">
        <div className="w-full">
          <video
            src={"/video/whatwedo3.2.MP4"}
            className="pt-10 sm:pt-6 w-[800px] sm:h-[1050px] rounded-4xl object-cover"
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
            className="text-[#252525] font-bold text-3xl sm:text-4xl py-10 my-2 sm:my-0 sm:py-5 sm:text-[65px]"
          >
            Line Production services in the UK. 
            <span className="text-[#F05A28]">.</span>
          </motion.h1>
          <div className="bg-[#D9E5E3] p-6 my-4 rounded-2xl">
            <span className="font-dmSans font-semibold text-2xl sm:text-3xl text-[#6E6E73]">
Your trusted production arm in the UK, designed to execute without compromise.

            </span>
          </div>
          <p className="text-[#6E6E73] text-lg max-w-xl pt-3 font-semibold">
We provide line production services UK as a UK based line production partner for international studios, producers, and platforms, delivering seamless UK production services for film, TV, and digital projects ranging from music videos to feature films. As experts in film line production UK, we ensure efficient execution across every stage of production.
            <br />
            <br />
From early prep to final delivery, we act as a reliable local extension of your production team, offering complete production support in the UK while navigating UK regulations, locations, and logistics with clarity and efficiency.
            <br /> <br />
            Our team combines high-end film and television expertise with a practical, detail-driven approach to line production, ensuring your project isn't just produced, it is executed with control, clarity, and efficiency. We specialize in TV production services UK and film production services London, delivering excellence across both industries.

            <br /> <br />
          </p>

          <div className="mt-2 flex flex-col gap-4 max-w-xl">
            {[
              "Location scouting, casting, crew, and equipment sourcing",
              "Fast track permits and production insurance",
              "Efficient, discreet execution with premium on set experience",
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


        </div>
      </div>

      <section className="relative w-full min-h-[400px] sm:min-h-[600px] my-20 items-center flex justify-start bg-[url('/images/services/services-details/singleservie-bg.png')] bg-cover bg-center">
        <div className="max-w-[1340px] mx-auto w-full px-4 sm:px-0 py-11 gap-12 sm:flex-col justify-start items-center">
          {" "}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-medium text-2xl sm:text-4xl max-w-3xl text-left sm:text-[30px] pb-10 leading-tight"
          >
            Built for international studios, producers, and platforms{" "}
           
               <span className="text-[#F05A28]">
              {" "}
seeking a reliable UK-based production partner offering film production services London and nationwide support.            </span>{" "}
              
            We understand both the creative and operational demands of production  and that’s what sets us apart.

          </motion.h1>
          <p className="text-[#D0D0D0] text-lg max-w-xl pt-3 font-semibold">
We speak the language of both cinema and vertical. That’s our edge.
          </p>
          <div className="flex items-center justify-start">
            <Button text="Contact Us for more information" href="/contact" />
          </div>
        </div>
      </section>

      <div className="max-w-[1340px] sm:pt-11  mx-auto w-full sm:py-5 sm:flex items-center justify-center px-4 sm:px-0">
        <video
          src="/video/whatwedo3.1.MP4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full aspect-video rounded-2xl object-cover"
        ></video>
      </div>

      <LineProductionFAQs />
    </>
  );
}
