"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SiInstagram, SiTiktok, SiLinkedin, SiYoutube } from "react-icons/si";
import { motion } from "framer-motion";
import logo from "@/public/logos/logo.webp";
import { FiAlignLeft } from "react-icons/fi";
import { IoIosClose } from "react-icons/io";
import Button from "../common/Button";
import Link from "next/link";
import NewsletterModal from "../common/NewsletterModal";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const savedScrollY = useRef<number>(0);
  const navRef = useRef<HTMLElement | null>(null);
const [newsletterOpen, setNewsletterOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Directors", href: "/directors" },
    { name: "Gallery", href: "/gallery" },
    { name: "Industry Insights", href: "/industry-insights" },
  ];

  // Lock background scroll and preserve position
  useEffect(() => {
    if (menuOpen) {
      savedScrollY.current = window.scrollY || document.documentElement.scrollTop || 0;
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedScrollY.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, savedScrollY.current || 0);
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // onWheel on nav: stop propagation so wheel scrolling happens inside nav only
  const handleNavWheel = (e: React.WheelEvent) => {
    // stop wheel from reaching the document (prevents background scroll while cursor over nav)
    e.stopPropagation();
    // do not call preventDefault — allow native scroll on nav
    // but if nav can't scroll (at edges), browser may still scroll body; that's okay for desktop.
  };

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="2xl:max-w-[1340px] mx-auto w-full py-8 px-0 md:max-w-[1200px] flex justify-between items-center">
        <div>
          <Link href="/">
            <Image src={logo} alt="Sea Star" width={120} height={50} />
          </Link>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-5 text-white text-2xl">
            <a href="https://www.instagram.com/seastarproductionuk/" target="_blank" rel="noopener noreferrer">
              <SiInstagram />
            </a>
            <a href="https://www.tiktok.com/@seastarproductionuk" target="_blank" rel="noopener noreferrer">
              <SiTiktok />
            </a>
            <a href="https://www.youtube.com/@SeaStarProduction" target="_blank" rel="noopener noreferrer">
              <SiYoutube />
            </a>
            <a href="https://www.linkedin.com/company/100811176" target="_blank" rel="noopener noreferrer">
              <SiLinkedin />
            </a>
          </div>

          <button
            className="text-[#F05A28] text-5xl cursor-pointer"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FiAlignLeft />
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          {/* overlay */}
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/30"
            aria-hidden
          />

          {/* sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            className="fixed top-0 right-0 h-screen w-3/4 md:w-1/3 lg:w-[40%] xl:w-[28%] sm:w-full bg-black text-white z-50 shadow-lg flex flex-col px-6 py-8"
            style={{ overscrollBehavior: "contain" as const }}
          >
            <button
              className="self-start mb-8 text-[#F05A28] text-6xl border-2 border-[#F05A28] rounded p-1 cursor-pointer"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <IoIosClose />
            </button>

            {/* KEY: flex-1, min-h-0, overflow-y-auto, max-h-screen */}
            <nav
              ref={navRef}
              className="flex-1 min-h-0 flex flex-col gap-6 text-[18px] md:text-3xl 2xl:text-[45px] overflow-y-auto max-h-screen"
              style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
              onWheel={handleNavWheel}
              tabIndex={0} // allow focus so wheel behaves consistently
            >
              {menuItems.map((item) => (
                <Link key={item.name} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setNewsletterOpen(true);
                }}
                className="text-left cursor-pointer hover:text-[#F05A28] transition"
              >
                Our Newsletter
              </button>

              {/* filler so you can test scrolling on desktop */}
              <div className="h-12" />
              <div className="h-12" />
              <div className="h-12" />
              <div className="h-12" />
              <div className="h-12" />
            </nav>

            <div className="mt-6">
              <Button text="Contact Us" href="/contact" onClick={() => setMenuOpen(false)} />
            </div>
          </motion.div>
        </>
      )}
      <NewsletterModal
        isOpen={newsletterOpen}
        onClose={() => setNewsletterOpen(false)}
      />
    </header>
  );
}
