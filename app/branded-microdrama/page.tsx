"use client";
import Button from "@/components/common/Button";
import OurProcess from "@/components/sections/ourprocess";
import VerticalProductionModules from "@/components/sections/VerticalProductionModules";
import { motion } from "framer-motion";
import Image from "next/image";
import { Variants } from "framer-motion";


export default function BrandedMicrodrama() {

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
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
              Branded Microdrama  <br />
              Services
            </motion.h1>
          </div>
        </div>
      </section>
            <motion.div
variants={stagger}
initial="hidden"
whileInView="show"
viewport={{ once: true }}
className="max-w-[1300px] 2xl:max-w-[1340px] mx-auto w-full px-4 sm:px-0 pt-24 py-11 gap-12 sm:flex justify-between items-start"
>
        <div className="w-full">
      
                <Image
                              src="/images/140.png"
                              alt="Branded Microdrama"
                             width={600}
                             height={800}
                              className="object-cover"
                            />
        </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[#252525] font-bold text-3xl sm:text-5xl py-5 my-2 sm:my-0 sm:py-5 2xl:text-[60px]"
          >
            Branded vertical drama production built for mobile retention
            <span className="text-[#F05A28]">.</span>
          </motion.h1>
            <p className="text-[#6E6E73] text-lg max-w-2xl sm:pt-3 font-medium">
As a creative micro drama production company, we deliver premium branded vertical drama and branded micro drama series for brands and platforms. Our vertical drama studio creates campaign-ready content designed for engagement and performance.            <br />
          

          </p>
<motion.div
  variants={stagger}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="sm:flex gap-4"
>

  <motion.div
    variants={fadeUp}
    className="bg-[#D9E5E3] p-6 my-4 rounded-2xl flex flex-col"
  >
    <span className="font-dmSans font-medium text-2xl sm:text-[28px] text-[#252525] pb-2">
      Formats.
    </span>
    <span className="font-dmSans text-xl sm:text-xl text-[#6E6E73]">
9:16 episodic series, cutdowns, trailers, captions, key art.
    </span>
  </motion.div>

  <motion.div
    variants={fadeUp}
    className="bg-[#D9E5E3] p-6 my-4 rounded-2xl flex flex-col"
  >
    <span className="font-dmSans font-medium text-2xl sm:text-[28px] text-[#252525] pb-2">
      Speed.
    </span>
    <span className="font-dmSans text-xl sm:text-xl text-[#6E6E73]">
Typical delivery in 3–6 weeks depending on scope.
    </span>
  </motion.div>

  <motion.div
    variants={fadeUp}
    className="bg-[#D9E5E3] p-6 my-4 rounded-2xl flex flex-col"
  >
    <span className="font-dmSans font-medium text-2xl sm:text-[28px] text-[#252525] pb-2">
      Process.
    </span>
    <span className="font-dmSans text-xl sm:text-xl text-[#6E6E73]">
Structured approvals, brand safety, and delivery QC from a trusted branded short drama production team.
    </span>
  </motion.div>

</motion.div>
        

  <div className="sm:flex gap-2">
  <Button 
    text="Book a 15 minute call" 
    href="/contact" 
    orangeBg
    size="sm"
  />

  <Button 
    text="Request deck and budget bands" 
    href="/contact" 
    blackText
    size="sm"
  />
</div>

        </div>
    </motion.div>
         <section className="relative w-full min-h-[400px] sm:min-h-[600px] mt-20 items-center flex justify-start bg-[url('/images/verticalproduction.png')] bg-cover bg-center">
              <div className="max-w-[1300px] 2xl:max-w-[1340px] mx-auto w-full px-4 sm:px-0 py-11 gap-12 sm:flex-col justify-start items-center">
                {" "}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="text-white font-medium text-2xl sm:text-4xl max-w-3xl text-left pb-10 leading-tight"
                >
Mastering Brand Activation in the Age of Microdrama
                 
      
                </motion.h1>
                <p className="text-[#D0D0D0] text-lg max-w-xl">
Marketing is evolving fast, and mobile-first content is leading the shift. Our branded micro drama production approach helps brands move beyond awareness into real engagement.
                </p>
                <div className="bg-[#F05A28] max-w-3xl rounded-2xl p-4 mt-5">
                  <p className="text-lg text-white">
We create narrative-driven 9:16 stories designed for scroll culture. Through vertical branded storytelling, we turn your brand into an engaging micro drama marketing campaign built for social media and global platforms.
                  </p>
                </div>
             
              </div>
            </section>

            <VerticalProductionModules />

            <section className="bg-white py-24">
<div className="max-w-[1340px] mx-auto px-4">

<div className="grid lg:grid-cols-2 gap-16 items-center">

{/* IMAGE */}

<div>
<Image
src="/images/newpage1.png"
alt="vertical audience"
width={600}
height={550}
className="rounded-2xl object-cover"
/>
</div>


{/* CONTENT */}
<motion.div
  variants={stagger}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}

>


<h2 className="text-[#1E2939] font-bold text-3xl sm:text-[44px] leading-tight mb-6">
Engaging the<br/> Vertical Audience
<span className="text-[#F05A28]">.</span>
</h2>


{/* ORANGE HIGHLIGHT */}

<div className="bg-[#F05A28] text-white rounded-lg px-6 py-4 max-w-xl mb-6">
<p className="text-lg font-medium">
Today’s audience is mobile-first, engaged, and action-driven. Our branded vertical drama approach encourages interaction, sharing, and deeper brand connection.
</p>
</div>


<p className="text-[#6E6E73] text-lg max-w-xl mb-6">
As a micro drama production company, we help brands become part of culture through vertical branded storytelling that matches how audiences consume content today.
</p>


{/* QUOTE STYLE */}

<div className="flex gap-3 max-w-2xl">

<div className="w-[30px] bg-[#F05A28]"></div>

<p className="text-[#6E6E73] text-lg">
Gen Z are the generation most online on their mobiles, yet connecting with them meaningfully is increasingly difficult. Curated content that entertains, engages, and offers value is what works and that's exactly where branded vertical series excel. By meeting audiences where they are, in a format they love, your brand can become part of their daily digital story.
</p>

</div>



</motion.div>

</div>
</div>
</section>

<section className="relative py-28 bg-[url('/images/image121.png')] bg-cover bg-center">

<div className="absolute inset-0 bg-black/20"></div>

<div className="relative max-w-[1340px] mx-auto px-8">

<motion.h2
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.6 }}
className="text-white text-center font-bold text-3xl sm:text-[60px] mb-16"
>
Problems We Solve
</motion.h2>

<div className="grid md:grid-cols-2 gap-8">

{/* CARD 1 */}

<motion.div
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.5 }}
whileHover={{ y:-8, scale:1.02 }}
className="group relative overflow-hidden bg-[#243247]/90 rounded-xl p-6 flex gap-4 items-start border border-transparent transition-all duration-300 hover:border-[#F05A28]/60 hover:bg-[#2b3a52]/90 hover:shadow-xl"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
>
<Image src="/images/ne1.svg" alt="icon" width={28} height={28}/>
</motion.div>

<p className="text-white text-lg leading-relaxed transition-colors duration-300">
Turn campaigns into engaging branded micro drama series
</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-xl"></div>

</motion.div>


{/* CARD 2 */}

<motion.div
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.5 }}
whileHover={{ y:-8, scale:1.02 }}
className="group relative overflow-hidden bg-[#243247]/90 rounded-xl p-6 flex gap-4 items-start border border-transparent transition-all duration-300 hover:border-[#F05A28]/60 hover:bg-[#2b3a52]/90 hover:shadow-xl"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
>
<Image src="/images/ne2.svg" alt="icon" width={28} height={28}/>
</motion.div>

<p className="text-white text-lg leading-relaxed">
Build high-performing micro drama marketing campaigns
</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-xl"></div>

</motion.div>


{/* CARD 3 */}

<motion.div
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.5 }}
whileHover={{ y:-8, scale:1.02 }}
className="group relative overflow-hidden bg-[#243247]/90 rounded-xl p-6 flex gap-4 items-start border border-transparent transition-all duration-300 hover:border-[#F05A28]/60 hover:bg-[#2b3a52]/90 hover:shadow-xl"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
>
<Image src="/images/ne3.svg" alt="icon" width={28} height={28}/>
</motion.div>

<p className="text-white text-lg leading-relaxed">
Maintain consistency across content production</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-xl"></div>

</motion.div>


{/* CARD 4 */}

<motion.div
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.5 }}
whileHover={{ y:-8, scale:1.02 }}
className="group relative overflow-hidden bg-[#243247]/90 rounded-xl p-6 flex gap-4 items-start border border-transparent transition-all duration-300 hover:border-[#F05A28]/60 hover:bg-[#2b3a52]/90 hover:shadow-xl"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
>
<Image src="/images/ne4.svg" alt="icon" width={28} height={28}/>
</motion.div>

<p className="text-white text-lg leading-relaxed">
Ensure brand safety with structured workflows</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-xl"></div>

</motion.div>

</div>

</div>
</section>
<OurProcess/>
<section className="bg-white py-24">
<div className="max-w-[1300px] 2xl:max-w-[1340px] mx-auto px-4">

{/* HEADING */}

<motion.div
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.6 }}
className="text-center mb-16"
>
<h2 className="text-[#1E2939] font-bold text-3xl sm:text-[48px]">
Approvals and brand safety
</h2>

<p className="text-[#6E6E73] mt-2">
Critical for enterprise buyers
</p>
</motion.div>


{/* APPROVAL CARDS */}

<motion.div
initial="hidden"
whileInView="show"
viewport={{ once:true }}
variants={{
hidden:{},
show:{ transition:{ staggerChildren:0.18 } }
}}
className="grid md:grid-cols-4 gap-8 mb-12"
>

{/* CARD 1 */}

<motion.div
variants={{
hidden:{opacity:0,y:40},
show:{opacity:1,y:0}
}}
whileHover={{ y:-6 }}
transition={{ duration:0.4 }}
className="group relative overflow-hidden bg-[#F9FAFB] rounded-2xl p-10 text-center border border-transparent hover:border-[#F05A28]/50 hover:shadow-lg transition-all duration-300"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
className="flex justify-center mb-4"
>
<Image src="/images/app1.svg" alt="icon" width={44} height={44}/>
</motion.div>

<h4 className="text-[#1E2939] font-semibold text-lg mb-1">
Script sign-off
</h4>

<p className="text-[#6E6E73] text-sm">
before production
</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

</motion.div>


{/* CARD 2 */}

<motion.div
variants={{
hidden:{opacity:0,y:40},
show:{opacity:1,y:0}
}}
whileHover={{ y:-6 }}
transition={{ duration:0.4 }}
className="group relative overflow-hidden bg-[#F9FAFB] rounded-2xl p-10 text-center border border-transparent hover:border-[#F05A28]/50 hover:shadow-lg transition-all duration-300"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
className="flex justify-center mb-4"
>
<Image src="/images/app2.svg" alt="icon" width={44} height={44}/>
</motion.div>

<h4 className="text-[#1E2939] font-semibold text-lg mb-1">
Wardrobe and product
</h4>

<p className="text-[#6E6E73] text-sm">
integration approval
</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

</motion.div>


{/* CARD 3 */}

<motion.div
variants={{
hidden:{opacity:0,y:40},
show:{opacity:1,y:0}
}}
whileHover={{ y:-6 }}
transition={{ duration:0.4 }}
className="group relative overflow-hidden bg-[#F9FAFB] rounded-2xl p-10 text-center border border-transparent hover:border-[#F05A28]/50 hover:shadow-lg transition-all duration-300"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
className="flex justify-center mb-4"
>
<Image src="/images/app3.svg" alt="icon" width={44} height={44}/>
</motion.div>

<h4 className="text-[#1E2939] font-semibold text-lg mb-1">
Rough cut approval
</h4>

<p className="text-[#6E6E73] text-sm">
before final delivery
</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

</motion.div>


{/* CARD 4 */}

<motion.div
variants={{
hidden:{opacity:0,y:40},
show:{opacity:1,y:0}
}}
whileHover={{ y:-6 }}
transition={{ duration:0.4 }}
className="group relative overflow-hidden bg-[#F9FAFB] rounded-2xl p-10 text-center border border-transparent hover:border-[#F05A28]/50 hover:shadow-lg transition-all duration-300"
>

<motion.div
whileHover={{ rotate:8, scale:1.1 }}
transition={{ type:"spring", stiffness:300 }}
className="flex justify-center mb-4"
>
<Image src="/images/app4.svg" alt="icon" width={44} height={44}/>
</motion.div>

<h4 className="text-[#1E2939] font-semibold text-lg mb-1">
Final master delivery 
</h4>

<p className="text-[#6E6E73] text-sm">
with full QC
</p>

<div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-[#F05A28] to-transparent transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

</motion.div>

</motion.div>


{/* CONFIDENTIALITY BAR */}

<motion.div
initial={{ opacity:0, y:40 }}
whileInView={{ opacity:1, y:0 }}
viewport={{ once:true }}
transition={{ duration:0.5 }}
whileHover={{ scale:1.02 }}
className="bg-[#0F1B2D] rounded-xl py-6 flex items-center justify-center gap-4 shadow-lg"
>

<motion.div
animate={{ scale:[1,1.1,1] }}
transition={{ repeat:Infinity, duration:2 }}
>
<Image src="/images/lock.svg" alt="lock" width={26} height={26}/>
</motion.div>

<p className="text-white text-lg font-medium">
Confidentiality and NDAs supported
</p>

</motion.div>

</div>
</section>
    </>
  );
}
