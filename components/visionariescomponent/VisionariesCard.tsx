"use client";
import Image from "next/image";


export default function VisionariesCard() {
const team = [
  {
    name: "Deniz Yıldız",
    role: "Founder and Executive Producer",
    img: "/images/team/deniz.webp",
    description: `Deniz Yıldız is a London based producer and co-founder of Sea Star Productions, a film company focused on creating cinematic and engaging stories across both traditional and modern formats.

He started his career in the camera department, where he built a strong understanding of visual storytelling and production craft. This experience now shapes his clear and practical approach as a producer.

Deniz has worked on international projects for Netflix, BBC, and Sky TV, Paramount, as well as feature films like Charlie’s Angels. Today, he leads Sea Star Productions, developing story led projects that combine quality, creativity, and innovation.`
  },
  {
    name: "Zeynep Yıldız",
    role: "Co-Founder, Producer and Casting",
    img: "/images/team/zeynep.webp",
    description: `Since 2013, Zeynep has worked across feature films, television series, and commercial projects as a production and costume designer. In recent years, she has focused on the vertical drama format, delivering standout projects within this emerging space.

At Sea Star Productions, Zeynep leads the casting process, drawing on her worldwide network of talented performers. She also collaborates closely with creative departments throughout development, ensuring every vertical production meets the company’s high standards.

Passionate about innovative storytelling and digital platforms, Zeynep’s goal is to produce high quality vertical content while continually raising the standard for this new generation of media, particularly within the talent and creative departments.`
  },
  {
    name: "Defne Turan",
    role: "Head of Production",
    img: "/images/team/defne.webp",
    description: `After specialising in theatre production and art during high school in the U.S., Defne moved to the UK to study film and has since worked across short films, HETV, and feature productions before moving into vertical dramas.

With extensive experience in vertical video and assistant directing, she brings a distinctive mix of creativity and logistical expertise to every project, offering a skill set uniquely aligned with the demands of the vertical world.

Defne also leads on location management at Sea Star Productions, collaborating with directors and production teams to ensure seamless shoots across all environments. Passionate about creative collaboration and vertical storytelling, she continues to play a key role in shaping the future of microdramas, one production at a time.`
  },
  {
    name: "Bethany Thomson",
    role: "Creative Lead",
    img: "/images/team/bethany.png",
    description: `Bethany Thomson is the Creative Lead at Sea Star Productions, where she pioneers storytelling in the emerging microdrama world and works to progress the industry in the UK.

With a background spanning across locations, short films, marketing, and music videos, she now leads the business and marketing side of Sea Star Productions as well as supporting production processes that are reshaping how audiences engage with stories on mobile platforms.

Passionate about the future of vertical dramas, she works to inspire the next generation of filmmakers to think beyond the traditional screen and instead, into an industry that is constantly growing and looking for new creatives. She also has a great insight into how vertical storytelling is integral to a brand's successful digital marketing strategy.`
  },
  {
    name: "Jack Yuan",
    role: "Director",
    img: "/images/team/jack.webp",
    description: `Jack is a high impact director specialising in the global vertical drama explosion. With 35+ series directed, he has accumulated over 1.64 Billion total views and generated £7.5M + ($9.4M+) in total revenue for platforms. Master of the "3 second golden hook" and high retention narrative mechanics, Jack excels at bridging Asian production efficiency with high end cinematic aesthetics for international markets.`
  }

];


  return (
    <>
  

      <div className="px-4 sm:px-0 max-w-[1340px] mx-auto w-full py-10 sm:py-20">
        <div className="sm:mx-auto w-full rounded-3xl">
          {team.map((talent) => (
            <div
              key={talent.name}
              className=" w-full rounded-2xl shadow-xs mt-10 p-4 sm:p-8 border-3 border-[#e7edecd7]"
            >
              
                <div className="w-full sm:flex gap-8">
                      <div className="sm:w-[30%] pt-5 sm:pt-0">
            
                      <Image
                        src={talent.img}
                        alt={talent.name}
                        className="w-full h-[400px] aspect-square object-cover rounded-2xl mb-4"
                        height={500}
                        width={400}
                      />
                       <h3 className="text-3xl font-semibold text-[#252525]">{talent.name}</h3>
    <p className="text-[16px] text-[#F05A28] font-medium mt-1">{talent.role}</p>
             
                  </div>
                  <div className="bg-[#E7EDEC] mt-10 sm:mt-0 sm:p-4 rounded-2xl sm:w-[70%]">
                    <div className="sm:w-full px-5 py-5 flex flex-col justify-between h-full group">
                    
                      <p className="text-[#6E6E73] font-normal text-base sm:text-xl mb-4 whitespace-pre-line">
                        {talent.description}
                      </p>
            
                    </div>
                  </div>

                
                </div>
             
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
