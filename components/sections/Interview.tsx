import Image from "next/image";

export default function Interview() {
  return (
    <div className="max-w-[1340px] pt-11 mx-auto w-full py-5 sm:flex items-center justify-center px-4 sm:px-0">
      
      <video
        src="/video/whatwedo1.MP4"
        poster="/images/about/interview.webp" 
        autoPlay
        loop
        muted
        playsInline
        className="w-full aspect-video rounded-2xl object-cover"
      >
        
        <Image
          src="/images/about/interview.webp"
          alt="Interview fallback"
          width={1200}
          height={500}
          className="w-full h-auto rounded-2xl object-cover"
        />
      </video>
      
    </div>
  );
}
