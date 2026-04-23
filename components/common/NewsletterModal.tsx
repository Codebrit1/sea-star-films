"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoIosClose } from "react-icons/io";
import { FiArrowUpRight } from "react-icons/fi";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsletterModal({ isOpen, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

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
        setTimeout(() => {
          onClose();
          setMsg(null);
        }, 1800);
      }
    } catch {
      setMsg({ type: "err", text: "Network error. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-2xl rounded-3xl px-6 sm:px-10 py-12 sm:py-16 bg-[url('/images/contact-bg.webp')] bg-cover bg-center bg-no-repeat shadow-2xl"
            >
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 text-[#F05A28] text-5xl cursor-pointer hover:scale-110 transition"
              >
                <IoIosClose />
              </button>

              <h2 className="text-white font-grotesk capitalize font-bold text-3xl sm:text-5xl leading-tight text-center">
                Subscribe to our newsletter
                <span className="text-[#F05A28]">.</span>
              </h2>
              <p className="text-gray-200 text-center mt-3 text-sm sm:text-base">
                Stay in the loop with our latest drops and insights.
              </p>

              <form onSubmit={handleSubscribe} className="w-full mt-8">
                <div className="flex w-full items-center border border-[#D4C8EC] rounded-full overflow-hidden p-2 pr-2 sm:pr-4">
                  <input
                    type="email"
                    placeholder="Enter Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent text-sm px-4 py-2 w-full text-white outline-none placeholder:text-gray-300"
                    required
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="relative px-4 sm:px-8 py-3 bg-[#F05A28] rounded-full flex items-center justify-center gap-2 text-white disabled:opacity-60 cursor-pointer whitespace-nowrap"
                  >
                    {loading ? "..." : "Subscribe"}
                    <FiArrowUpRight className="text-white text-xl" />
                  </button>
                </div>
                {msg && (
                  <p
                    className={`mt-3 text-sm text-center ${
                      msg.type === "ok" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {msg.text}
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}