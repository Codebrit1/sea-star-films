"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Discovery",
    text: "We dive into your brands personality, your audience and your long term goals; keeping your future activations in mind.",
    icon: "/images/1st.svg",
  },
  {
    title: "The Story",
    text: "Our specialist vertical writers craft emotionally driven narratives that position your brand at the center.",
    icon: "/images/2nd.svg",
  },
  {
    title: "Pre-Production",
    text: "Our in house production team scouts locations, casts talent and prepares every detail collaboratively. Keeping you at the centre of the story.",
    icon: "/images/3rd.svg",
  },
  {
    title: "Lights, Camera, Action!",
    text: "Your shoot starts with a professional micro-drama crew experienced in 9:16 bringing your brand’s story to life.",
    icon: "/images/4th.svg",
  },
  {
    title: "Delivery And Licensing",
    text: "We edit your series for vertical platforms or social media and can license globally for expanded reach.",
    icon: "/images/5th.svg",
  },
];

export default function OurProcess() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = Number(entry.target.getAttribute("data-index"));
            setActive(i);
          }
        });
      },
      { threshold: 0.6 }
    );

    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#F5F6F6] py-28">
      <div className="max-w-[1200px] mx-auto px-4 relative">

        <motion.h2
          initial={{ opacity:0, y:40 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:0.6 }}
          className="text-center text-[#1E2939] font-bold text-3xl sm:text-[48px] mb-20"
        >
          Our Process<span className="text-[#F05A28]">.</span>
        </motion.h2>

        {/* CENTER LINE */}
        <div className="absolute sm:left-1/2 top-40 -translate-x-1/2">
          <Image
            src="/images/line.svg"
            alt="line"
            width={14}
            height={700}
            className="hidden sm:flex"
          />
        </div>

        <div className="space-y-12">

          {steps.map((step, i) => {
            const left = i % 2 === 0;

            return (
              <motion.div
                key={i}
                data-index={i}
                ref={(el) => { refs.current[i] = el }}
                initial={{ opacity:0, y:60 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ duration:0.5 }}
                className="grid grid-cols-1 sm:grid-cols-[1fr_120px_1fr] items-center gap-6 sm:gap-0"
              >

                {/* LEFT CARD */}

                <div className="flex justify-end">
                  {left && (
                    <motion.div
                      whileHover={{ y:-6 }}
                      className={`bg-[#E9ECEB] rounded-xl p-6 w-full sm:w-[360px] transition-all duration-300 ${
                        active === i
                          ? "border border-[#F05A28] shadow-lg"
                          : "border border-transparent"
                      }`}
                    >
                      <h4 className="font-bold text-lg text-[#1E2939] mb-2">
                        {step.title}
                      </h4>

                      <p className="text-[#333333] text-sm leading-relaxed">
                        {step.text}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* CENTER ICON */}

                <div className={`hidden sm:flex ${left ? "justify-start" : "justify-end"}`}>
                  <motion.div
                    animate={
                      active === i
                        ? { scale:[1,1.15,1] }
                        : { scale:1 }
                    }
                    transition={{ duration:0.6 }}
                  >
                    <Image
                      src={step.icon}
                      alt="step"
                      width={52}
                      height={52}
                    />
                  </motion.div>
                </div>

                {/* RIGHT CARD */}

                <div>
                  {!left && (
                    <motion.div
                      whileHover={{ y:-6 }}
                      className={`bg-[#E9ECEB] rounded-xl p-6 w-full sm:w-[360px] transition-all duration-300 ${
                        active === i
                          ? "border border-[#F05A28] shadow-lg"
                          : "border border-transparent"
                      }`}
                    >
                      <h4 className="font-bold text-lg text-[#1E2939] mb-2">
                        {step.title}
                      </h4>

                      <p className="text-[#333333] text-sm leading-relaxed">
                        {step.text}
                      </p>
                    </motion.div>
                  )}
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}