"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

const faqs = [
  {
    question: "What rights are included in your licensing agreements?",
    answer: "All titles in our catalogue come with full global rights clearance, ensuring they're ready for worldwide distribution. We offer flexible deal structures, including exclusive and non exclusive licensing, format sales, and co distribution."
  },
  {
    question: "Do you offer licensing for just one country or territory?",
    answer: "We can but we prefer not to as it is hard to track the content stays in just that territory, this is why we also do not offer a large discounted rate if you’re looking to license content in one country."
  },
  {
    question: "Are you open to offers?",
    answer: "Yes! Let us know which titles you’re interested in and we can work together to find a deal that works for both of us."
  },
  {
    question: "What types of content do you license?",
    answer: "We specialize in short form, mobile first scripted microdramas and vertical series. Our catalogue includes both original productions and carefully selected microdramas from other production companies and platforms, all cleared for international distribution."
  },
  {
    question: "Who can license your content?",
    answer: "Our content is available for licensing to a broad range of partners, including AVOD, SVOD, VOD, and FAST platforms, broadcasters, streamers, and digital first platforms targeting mobile audiences."
  },
  {
    question: "How do I access your catalogue?",
    answer: "You can request our catalogue and explore licensing opportunities by contacting us directly, either head to our Contact Us page or send us an email at info@seastarfilm.com."
  }
];

export default function LicensingContent() {
  const [openIndex, setOpenIndex] = useState(0);
   const toggleFAQ = (index:number) => {
      setOpenIndex(openIndex === index ? -1 : index);
    };
  return (
    <>
      <section className="relative w-full min-h-[500px] sm:min-h-[500px] items-end flex justify-center bg-[url('/images/services/services-bg.webp')] bg-cover bg-center">
        <div className="max-w-[1340px] mx-auto w-full relative z-10 flex flex-row justify-center items-center h-full px-4 md:px-4 lg:px-4 pt-40 py-20">
          <div className="w-full sm:max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-white font-bold text-4xl text-center sm:text-[70px] pb-10 leading-tight uppercase"
            >
              Licensing & Content <br />
              Partnerships
            </motion.h1>
          </div>
        </div>
      </section>

      <div className="max-w-[1340px] mx-auto w-full px-4 sm:px-0 py-11 gap-10 sm:flex justify-between items-center">
       <div className="w-full sm:w-[50%] rounded-4xl sm:rounded-none overflow-hidden mt-10 sm:mt-6 mx-auto">
  <video
    src={"/video/whatwedo4.MP4"}
    className="w-[600px] h-[550px] object-cover"
    autoPlay
    muted
    loop
    playsInline
  />
</div>


        <div className="sm:w-[50%]">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[#252525] font-bold text-3xl py-0 pt-10 sm:py-5 sm:text-[65px]"
          >
            Licensing & Distribution
            <span className="text-[#F05A28]">.</span>
          </motion.h1>

          <p className="text-[#6E6E73] text-lg max-w-xl pt-3 font-semibold">
            We are also a global content licensing and distribution company
            connecting premium vertical storytelling with platforms worldwide.
            Our catalogue combines original productions with carefully selected
            microdramas from other production companies and platforms. Giving
            partners access to mini series, micro dramas, and vertical content
            designed to resonate with vertical audiences. All titles are cleared
            for international distribution and ready to perform across multiple
            markets.
          </p>
        </div>
      </div>
      <div className="max-w-[1340px] mx-auto w-full px-4 mb-10 sm:px-0 py-11 gap-10 sm:flex justify-between items-center">
        <div className="sm:w-[50%] sm:pt-0">
          <div className="w-full bg-[#E7EDEC] text-left p-4 sm:p-8 rounded-3xl flex flex-col justify-start items-start">
            <Image
              src="/images/services/services-details/cat1.png"
              alt="catq"
              height={200}
              width={700}
              className="mb-7"
            />

            <h1 className="font-bold text-3xl text-[#252525] mb-2">
              Our Catalogue
            </h1>

            <p className="text-lg text-[#6E6E73] max-w-[600px] mb-6">
              Our portfolio includes a wide mix of genres in the microdrama
              world. From typical vertical dramas about romance and lust, to
              stories pushing the vertical world forwards.
            </p>

            <h2 className="font-bold text-2xl text-[#252525] mb-4">
              We specialise in
            </h2>

            <div className="mt-2 flex flex-col gap-4 max-w-xl mb-10">
              {[
                "Short form and vertical first series for mobile audiences",
                "Scripted micro dramas designed for bingeable viewing",
                "Original productions and acquired formats with global rights clearance",
                "High volume catalogues for rapid deployment across markets",
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-transparent border-2 border-[#F05A28] flex items-center justify-center mt-1">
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
                        strokeWidth={3}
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
        <div className="sm:w-[50%] sm:pt-0 pt-10">
          <div className="w-full bg-[#E7EDEC] text-left p-4 sm:p-8 rounded-3xl flex flex-col justify-start items-start">
            <Image
              src="/images/services/services-details/cat2.png"
              alt="catq"
              height={50}
              width={600}
              className="mb-7 rounded-4xl h-[220px]"
            />

            <h1 className="font-bold text-3xl text-[#252525] mb-2">
              Distribution & Partnerships
            </h1>

            <p className="text-lg text-[#6E6E73] max-w-[600px] mb-6">
              We license content to a broad range of partners including
            </p>

            <h2 className="font-bold text-2xl text-[#252525] mb-4">
              We specialise in
            </h2>

            <div className="mt-2 flex flex-col gap-4 max-w-xl mb-4">
              {[
                "AVOD, SVOD, VOD and FAST platforms",
                "Broadcasters and streamers seeking innovative new formats",
                "Digital first and in app platforms targeting mobile native audiences",
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-transparent border-2 border-[#F05A28] flex items-center justify-center mt-1">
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
                        strokeWidth={3}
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
            <div className="bg-[#D9E5E3] p-6 my-4 rounded-2xl">
              <span className="font-dmSans font-semibold text-xl sm:text-3xl text-[#252525]">
                We offer flexible deal structures from exclusive and non-exclusive licensing to format sales and co-distribution.
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="relative w-full min-h-[400px] sm:min-h-[600px] my-10 sm:my-20 items-center flex justify-start">
                      <div className="max-w-[1340px] mx-auto w-full px-4 sm:px-12 rounded-3xl py-20 sm:py-11 gap-12 sm:flex-col justify-start items-center bg-[url('/images/services/services-details/lisencebg.png')] bg-cover bg-center">
                        {" "}
                        <motion.h1
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 1 }}
                          className="text-white font-medium text-4xl max-w-3xl text-left sm:text-[40px] pb-10 leading-tight"
                        >
                         Why Work With Us{" "}
                        
                        </motion.h1>
                         <div className="mt-2 flex flex-col gap-4 max-w-[700px] mb-10">
              {[
                "Catalogue includes premium micro dramas and short form formats with global appeal",
                "Full rights cleared for worldwide distribution",
                "Content designed for high engagement in mobile-first markets",
                "A licensing partner with the scale and flexibility to support international growth",
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-transparent border-2 border-[#F05A28] flex items-center justify-center mt-1">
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
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-[#fffff] font-dmSans text-lg">
                    {text}
                  </span>
                </div>
              ))}
            </div>
             <div className="bg-[#D9E5E3] p-6 my-4 rounded-2xl mt-2 flex gap-4 max-w-[700px] items-center justify-center mb-10">
              <span className="font-dmSans font-semibold text-lg sm:text-3xl text-[#252525]">
                <span className="text-[#F05A28]">Get in touch</span> to request our catalogue and explore licensing opportunities
              </span>
              <Link href="/contact">
              <div className="bg-amber-600 rounded-4xl p-3">
                            <FiArrowUpRight className="text-white text-4xl" />
                          </div>
                          </Link>
            </div>
                
                      </div>
                    </section>

      <div className="max-w-[1340px] sm:px-0 px-4 mx-auto w-full py-10 sm:flex justify-between items-start">
              <div className="max-w-[1340px] mx-auto w-full py-10 flex justify-between items-start">
                <div>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-[#252525] mt-4 font-bold text-xl sm:text-[30px]"
                  >
                    <span className="text-[#F05A28] align-baseline relative -top-[0.2em]">.</span>FAQ
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-[#252525] font-bold text-4xl sm:py-0 py-6 sm:text-[50px] leading-tight max-w-4xl"
                  >
                    Questions? <br/>
      Answered<span className="text-[#F05A28]">.</span>
                  </motion.h1>
                   <p className="text-[#252525] text-lg max-w-xl pt-3 font-semibold">
                  Still have questions? We’ve got you  covered. Let’s clear things up for you.
                  </p>
      
                </div>
               
              </div>
                <div className="max-w-[1340px] mx-auto w-full py-10 px-6">
                <div className="max-w-4xl">
                  {faqs.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`mb-4 bg-[#F5F5F5] rounded-lg overflow-hidden ${openIndex === index ? "border-2 border-[#F05A28] " : " "}`}
                    >
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-[#EBEBEB] transition-colors"
                      >
                        <span className="text-[#252525] font-semibold text-lg pr-4">
                          {faq.question}
                        </span>
                        <div className="shrink-0">
                          {openIndex === index ? (
                            <svg
                              className="w-6 h-6 text-[#F05A28] border-2 border-[#F05A28]"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M20 12H4"
                              />
                            </svg>
                          ) : (
                            <svg
                              className="w-6 h-6 text-[#F05A28] border-2 border-[#F05A28]"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                              />
                            </svg>
                          )}
                        </div>
                      </button>
                      
                      <motion.div
                        initial={false}
                        animate={{
                          height: openIndex === index ? "auto" : 0,
                          opacity: openIndex === index ? 1 : 0
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-[#252525] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>
      
              </div>

          
    </>
  );
}
