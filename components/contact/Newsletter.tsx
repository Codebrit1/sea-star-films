"use client";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { useState } from "react";

export default function Newsletter() {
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
    <section className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pb-20">
      <div className="sm:mb-0 relative z-10 flex flex-col rounded-3xl py-20 justify-center items-center text-center h-full px-4 md:px-6 lg:px-8 bg-[url('/images/contact-bg.webp')] bg-cover bg-center bg-no-repeat">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white font-grotesk capitalize font-bold text-3xl sm:text-[70px] leading-tight"
        >
          Subscribe to our newsletter
          <br className="hidden sm:block"/> to Get Updates
          <span className="text-[#F05A28]">.</span>
        </motion.h1>
<form onSubmit={handleSubscribe} className="w-full max-w-2xl mt-10">
          <div className="flex w-full items-center border border-[#D4C8EC] rounded-full overflow-hidden p-2 pr-4">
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
              className="relative px-2 sm:px-10 py-3 bg-[#F05A28] rounded-full flex items-center justify-center gap-2 text-white disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Subscribing..." : "Subscribe"}
              <FiArrowUpRight className="text-white text-xl" />
            </button>
          </div>
          {msg && (
            <p className={`mt-3 text-sm ${msg.type === "ok" ? "text-green-400" : "text-red-400"}`}>
              {msg.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
