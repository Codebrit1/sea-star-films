"use client";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

interface RoundedButtonProps {
  text: string;
  href: string;
  blackText?: boolean;
  orangeBg?: boolean;
  size?: "sm" | "md" | "lg";   // 👈 new
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function Button({
  text,
  href,
  blackText,
  orangeBg,
  size = "md",   // 👈 default
  onClick,
}: RoundedButtonProps) {

  const sizeClasses = {
    sm: "text-[14px] sm:text-[16px] px-4 py-2",
    md: "text-[18px] sm:text-[22px] px-6 py-3",
    lg: "text-[20px] sm:text-[28px] px-8 py-4",
  };

  return (
    <Link
      href={href}
      scroll={true}
      onClick={onClick}
      className={`
        group relative inline-flex items-center gap-4 mt-10
        rounded-full border border-[#F05A28]
        ${sizeClasses[size]}
        ${orangeBg ? "bg-[#F05A28] text-white" : ""}
        ${blackText ? "text-black hover:text-white" : ""}
        ${!orangeBg && !blackText ? "text-white" : ""}
        overflow-hidden transition-all self-start
      `}
    >
      {!orangeBg && (
        <span
          className="
            absolute left-0 top-0 h-full w-0 bg-[#F05A28]
            rounded-full transition-all duration-500 ease-out
            group-hover:w-full
          "
        ></span>
      )}

      <span className="relative z-10">{text}</span>

      <span className="relative z-10 w-8 h-8 sm:w-10 sm:h-10 bg-[#F05A28] rounded-full flex items-center justify-center">
        <FaArrowRight className="text-white text-sm sm:text-lg" />
      </span>
    </Link>
  );
}