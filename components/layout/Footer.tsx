"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "../common/Button";
import { FaArrowRight } from "react-icons/fa";
import { SiInstagram, SiTiktok, SiLinkedin, SiYoutube } from "react-icons/si";

const instaGallery = [
  "/images/insta1.webp",
  "/images/insta2.webp",
  "/video/whatwedo4.MP4",
  "/images/insta4.webp",
  "/images/insta5.webp",
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setMsg(null);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMsg({ type: "err", text: data?.message || "Something went wrong" });
      } else {
        setMsg({ type: "ok", text: "Subscribed! Thanks for joining." });
        setEmail("");
      }
    } catch {
      setMsg({ type: "err", text: "Network error. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <footer className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5">
        {instaGallery.map((src, index) => (
          <div key={index} className="relative aspect-4/3 w-full h-[450px]">
            {src.endsWith(".MP4") ? (
              <video
                src={src}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <Image
                src={src}
                alt={`Instagram image ${index + 1}`}
                fill
                className="object-cover"
              />
            )}

            <div className="absolute inset-0 bg-black/30 hover:bg-black/10 transition duration-300" />
            {index === 2 && (
              <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/40">
                <a
                  href="https://www.instagram.com/seastarproductionuk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={"/images/group.webp"}
                    alt={`Instagram image ${index + 1}`}
                    className="object-contain h-12 w-12 cursor-pointer"
                    height={50}
                    width={50}
                  />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      <div
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/footer-bg.webp')" }}
      >
        <div>
          <div />
          <div className="relative 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-24 px-6 text-center flex flex-col justify-center items-center">
            <h2 className="text-white font-bold text-4xl sm:text-5xl md:text-6xl mb-4 leading-tight">
              GOT A PROJECT
            </h2>
            <p className="text-gray-200 text-xl sm:text-4xl font-medium sm:mb-8">
              Or need premium content for your platform?
            </p>
            <div className="flex items-center justify-center">
              <Button text="Lets Talk" href="/contact" />
            </div>
          </div>
        </div>

        <div className="py-12 text-gray-300">
          <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-4 gap-10 px-6 border-b border-[#dadadaa6] pb-12">
            <div>
              <h3 className="text-white text-[28px] font-semibold mb-4">Location</h3>
              <a
                href="https://maps.app.goo.gl/HavnZWGN8CAddAa88"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-xl leading-relaxed hover:text-[#F05A28] cursor-pointer block"
              >
                Unit 10, Roslin Square, Roslin Rd, London W3 8DH
              </a>
              <div className="flex gap-3 mt-4">
                <a href="https://www.instagram.com/seastarproductionuk/" target="_blank" rel="noopener noreferrer" className="bg-[#F05A28] p-2 rounded-4xl">
                  <SiInstagram className="text-white text-2xl cursor-pointer" />
                </a>
                <a href="https://www.tiktok.com/@seastarproductionuk" target="_blank" rel="noopener noreferrer" className="bg-[#F05A28] p-2 rounded-4xl">
                  <SiTiktok className="text-white text-2xl cursor-pointer" />
                </a>
                <a href="https://www.youtube.com/@SeaStarProduction" target="_blank" rel="noopener noreferrer" className="bg-[#F05A28] p-2 rounded-4xl">
                  <SiYoutube className="text-white text-2xl cursor-pointer" />
                </a>
                <a href="https://www.linkedin.com/company/100811176" target="_blank" rel="noopener noreferrer" className="bg-[#F05A28] p-2 rounded-4xl">
                  <SiLinkedin className="text-white text-2xl cursor-pointer" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white text-[28px] font-semibold mb-4">Pages</h3>
              <ul className="space-y-2 text-base sm:text-xl leading-relaxed">
                <li><a href="/contact" className="hover:text-[#F05A28]">Contact Us</a></li>
                <li><a href="/privacy-policy" className="hover:text-[#F05A28]">Privacy Policy</a></li>
                <li><a href="/about" className="hover:text-[#F05A28]">About</a></li>
                <li><a href="/industry-insights" className="hover:text-[#F05A28]">Industry Insights</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-[28px] font-semibold mb-4">Contact</h3>
              <a href="tel:+442039181235" className="text-base sm:text-xl leading-relaxed hover:text-[#F05A28] block">
                020 3918 1235
              </a>
              <a href="mailto:info@seastarfilm.com" className="text-base sm:text-xl leading-relaxed hover:text-[#F05A28] block">
                info@seastarfilm.com
              </a>
            </div>

            <div>
              <h3 className="text-white text-[28px] font-semibold mb-4">
                Subscribe Our Newsletter
              </h3>
              <form onSubmit={handleSubscribe}>
                <div className="flex items-center border border-white rounded-full overflow-hidden p-2 pr-4">
                  <input
                    type="email"
                    placeholder="Enter Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent text-sm px-4 py-2 w-full text-white outline-none"
                    required
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="relative w-12 h-10 bg-[#F05A28] rounded-full flex items-center justify-center disabled:opacity-60 cursor-pointer"
                  >
                    <FaArrowRight className="text-white text-xl" />
                  </button>
                </div>
                {msg && (
                  <p className={`mt-2 text-sm ${msg.type === "ok" ? "text-green-400" : "text-red-400"}`}>
                    {msg.text}
                  </p>
                )}
              </form>
            </div>
          </div>
          <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full flex justify-center items-center">
            <p className="text-base sm:text-xl leading-relaxed pt-8 text-center">
              © 2026, All Rights Reserved by Sea Star Productions. Designed & Developed by{" "}
              <span className="block sm:inline cursor-pointer">
                {" "}
                <a
                  href="https://codebrit.co.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F05A28] font-semibold hover:underline cursor-pointer"
                >
                  Codebrit Digital
                </a>
                .
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}