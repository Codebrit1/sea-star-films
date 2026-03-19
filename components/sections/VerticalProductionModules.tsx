"use client";
import { useState } from "react";
import Image from "next/image";
import { Send, MessageCircle, X, CircleCheck } from "lucide-react";

export default function VerticalProductionModules() {

const [tab,setTab] = useState(1)

return (

<section className="bg-[#EEF1F0] py-24">

<div className="max-w-[1340px] mx-auto px-1 sm:px-4 justify-center items-center flex flex-col">

<h2 className="text-center text-[#252525] font-bold text-3xl sm:text-[48px] pb-10">
Vertical Production Modules<span className="text-[#F05A28]">.</span>
</h2>



<div className="sticky sm:static top-[70px] z-30 bg-[#EEF1F0] w-full py-4 mb-12">

<div className="flex gap-3 overflow-x-auto scrollbar-hide justify-start sm:justify-center py-4 sm:py-0">

<button onClick={()=>setTab(1)} className={`whitespace-nowrap px-6 py-3 rounded-full border transition ${tab===1 ? "bg-[#F05A28] text-white border-[#F05A28]" : "border-gray-300 text-[#252525]"}`}>
What We Produce
</button>

<button onClick={()=>setTab(2)} className={`whitespace-nowrap px-6 py-3 rounded-full border transition ${tab===2 ? "bg-[#F05A28] text-white border-[#F05A28]" : "border-gray-300 text-[#252525]"}`}>
What You Receive
</button>

<button onClick={()=>setTab(3)} className={`whitespace-nowrap px-6 py-3 rounded-full border transition ${tab===3 ? "bg-[#F05A28] text-white border-[#F05A28]" : "border-gray-300 text-[#252525]"}`}>
Timelines
</button>

<button onClick={()=>setTab(4)} className={`whitespace-nowrap px-6 py-3 rounded-full border transition ${tab===4 ? "bg-[#F05A28] text-white border-[#F05A28]" : "border-gray-300 text-[#252525]"}`}>
Formats and specs
</button>

</div>
</div>


{/* TAB 1 */}

{tab===1 && (
<div className="bg-white rounded-2xl max-w-[1200px] px-10 py-10">
<div className="sm:flex justify-between gap-12 items-center">

<div>

<h3 className="text-[#101828] font-bold text-3xl sm:text-4xl sm:pb-6 mb-10">
What We Produce
</h3>

<div className="sm:flex gap-3 max-w-3xl">

<ul className="space-y-5 text-[#1E2939] pb-5">

<li className="flex gap-2">
<CircleCheck className="text-[#F05A28]" size={32}/>
Branded microdrama series: 8 to 20 episodes, 30 to 90 seconds each
</li>

<li className="flex gap-2">
<CircleCheck className="text-[#F05A28]" size={24}/>
Vertical first cinematography and edit language
</li>

</ul>

<ul className="space-y-5 text-[#1E2939] pb-5">
<li className="flex gap-2">
<CircleCheck className="text-[#F05A28]" size={32}/>
Script and hook structure designed for scroll behaviour and repeat viewing
</li>
</ul>

</div>

</div>


{/* PHONES */}

<div className="sm:flex gap-6">

{/* PHONE WITH VIDEO */}

<div className="relative sm:w-[460px]">



<div className="relative w-[260px]">

<video
src="/video/whatwedo1.MP4"
autoPlay
loop
width={240}
height={620}
muted
className="absolute top-[14px] h-[488px] left-2.5 object-cover rounded-[30px] z-20"
/>

<Image
src="/images/iPhone.png"
alt="iphone frame"
width={260}
height={560}
className="relative z-10"
/>

</div>

</div>

<Image
src="/images/iphone2.png"
alt="iphone frame"
width={260}
height={560}
className="relative z-10"
/>



</div>

</div>
</div>
)}
{tab===2 && (
<div className="bg-white rounded-2xl max-w-[1000px] px-10 py-20">
<div className="sm:flex justify-between gap-12 items-center">

<div>

<h3 className="text-[#101828] font-bold text-3xl sm:text-4xl sm:pb-6 mb-10">
What You Receive
</h3>
<div className="sm:flex gap-4 pb-15">
<ul className="space-y-5 text-[#1E2939]">

<li className="flex gap-2"><CircleCheck className="text-[#F05A28]"/> Caption files and subtitle burn in versions</li>

<li className="flex gap-2"><CircleCheck className="text-[#F05A28]"/> Key art stills and thumbnail options</li>
<li className="flex gap-2"><CircleCheck className="text-[#F05A28]"/> Delivery checklist and QC pass</li>

</ul>
<ul className="space-y-5 text-[#1E2939] sm:pt-0 pt-5">

<li className="flex gap-2"><CircleCheck className="text-[#F05A28]"/> Episode masters in 9:16 (platform ready)</li>

<li className="flex gap-2"><CircleCheck className="text-[#F05A28]"/> Cutdowns for paid social (6 to 12 assets)</li>
<li className="flex gap-2"><CircleCheck className="text-[#F05A28]"/> Trailer or teaser (1 to 2 versions)</li>

</ul>
</div>

</div>


<div className="flex">

<Image
src="/images/receive.png"
alt="vertical drama"
width={320}
height={600}
/>

</div>

</div>
</div>

)}
{tab===3 && (

<div className="bg-white max-w-[1200px] mx-auto px-4 rounded-4xl">

<div className="flex flex-col lg:flex-row items-center justify-between gap-16">

{/* LEFT CARD */}

<div className="rounded-3xl p-12 w-full max-w-[350px]">


<h3 className="text-[#101828] font-bold text-3xl sm:text-4xl sm:pb-6 mb-10">
Timelines
</h3>

<div className="space-y-10">

{/* ITEM 1 */}

<div className="flex items-start gap-6">

<div className="bg-[#F05A28] text-white w-12 h-12 flex items-center justify-center rounded-full font-semibold">
1
</div>

<div>
<h3 className="text-[#101828] font-bold text-xl">
Development
</h3>
<p className="text-[#667085] text-sm">
5 to 10 working days
</p>
</div>

</div>


{/* ITEM 2 */}

<div className="flex items-start gap-6">

<div className="bg-[#F05A28] text-white w-12 h-12 flex items-center justify-center rounded-full font-semibold">
2
</div>

<div>
<h3 className="text-[#101828] font-bold text-xl">
Shoot
</h3>
<p className="text-[#667085] text-sm">
1 to 4 days depending on scope
</p>
</div>

</div>


{/* ITEM 3 */}

<div className="flex items-start gap-6">

<div className="bg-[#F05A28] text-white w-12 h-12 flex items-center justify-center rounded-full font-semibold">
3
</div>

<div>
<h3 className="text-[#101828] text-lg font-bold text-xl">
Post and Delivery
</h3>
<p className="text-[#667085] text-sm">
7 to 14 working days
</p>
</div>

</div>

</div>

</div>


{/* RIGHT IMAGE */}

<div className="flex justify-center">

<Image
src="/images/new101.png"
alt="vertical drama"
width={600}
height={620}
className="rounded-[28px]"
/>

</div>

</div>

</div>

)}
{tab===4 && (
<div className="bg-white rounded-2xl max-w-[1200px] px-10 py-10">
<div className="sm:flex justify-between gap-12 items-center">

<div>

<h3 className="text-[#101828] font-bold text-3xl sm:text-4xl sm:pb-6 mb-10">
Formats and Specs
</h3>

<div className="sm:flex gap-3 sm:max-w-3xl">

<ul className="space-y-5 text-[#1E2939] pb-5">

<li className="flex gap-2">
<CircleCheck className="text-[#F05A28]" size={32}/>
9:16 primary master, optional 1:1 and 16:9 versions
</li>

<li className="flex gap-2">
<CircleCheck className="text-[#F05A28]" size={24}/>
Subtitles and safe zone compliance
</li>

</ul>

<ul className="space-y-5 text-[#1E2939] pb-5">
<li className="flex gap-2">
<CircleCheck className="text-[#F05A28]" size={32}/>
Audio mix and loudness checks if required by client
</li>
</ul>

</div>

</div>


{/* PHONES */}

<div className="sm:flex gap-6">

{/* PHONE WITH VIDEO */}

<div className="relative sm:w-[460px]">

<div className="relative sm:w-[260px]">

<video
src="/video/whatwedo1.MP4"
autoPlay
loop
muted
width={240}
height={620}
className="absolute top-[14px] h-[488px] left-2.5 object-cover rounded-[30px] z-50"
/>

<Image
src="/images/iPhone.png"
alt="iphone frame"
width={260}
height={560}
className="relative z-10"
/>

</div>

</div>

<Image
src="/images/iphone2.png"
alt="iphone frame"
width={260}
height={560}
className="relative z-10"
/>



</div>

</div>
</div>
)}




</div>

</section>

)
}