"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, X } from "lucide-react";
import Link from "next/link";

type Msg = {
  from: "user" | "bot";
  text: string;
  actions?: { label: string; href: string; asButton?: boolean }[];
};

const PREDEFINED_QAS: { q: string; a: string; actions?: Msg["actions"] }[] = [
  {
    q: "Can you cast with American Accents?",
    a:
      "Yes! We have a bank of vertical talent in the UK who speak with perfect American accents, we can also tailor our casting to whichever needs you have.",
  },
  {
    q: "Do you have scripts?",
    a:
      "Yes! We have a large selection of professional vertical writers at your disposal. We also have a script catalogue with ideas ready to be taken into production immediately, spanning across a range of genres.",
  },
  {
    q: "How many episodes are a typical vertical drama?",
    a:
      "A vertical drama, also called a vertical screen short drama or micro-drama, doesn’t have one standard episode count because it depends on the production. Most vertical dramas end up with 60 to 120 episodes, some shorter ones have around 30 to 50 episodes. Episodes are usually very brief at about 1 to 3 minutes each, which is why the overall count tends to be high.",
  },
  {
    q: "Which cameras do you use for vertical production and how many cameras are involved?",
    a:
      "We primarily shoot vertical content with the ARRI Alexa Mini LF using full-frame and vintage lens options.\nDepending on the production, we typically use 1 to 3 cameras to deliver dynamic cinematic angles. We also integrate Sony FX6, Sony FX9 and DJI Ronin 4D 8K for more agile setups when needed.",
  },
  {
    q: "Do you assist with marketing trailers thumbnails and promotional content",
    a:
      "Yes, we do assist with marketing materials, and our support goes far beyond simply handing over the finished drama. We create tailored promotional assets that match your platform’s style and viewer behavior. This includes short high impact trailers designed for vertical viewing, eye catching thumbnails that improve click through rates.",
  },
  {
    q: "How do you handle music licensing and sound design for vertical formats?",
    a:
      "We handle music licensing and sound design in a way that lets us tailor the audio experience to the needs of your platform and the specific tone of the drama. We can use licensed sound libraries when you need a fast efficient solution, or we can collaborate with a dedicated composer to create original tracks that match the emotional beats of the story.",
    actions: [{ label: "Licensing & Content Partnerships", href: "/licensing-content", asButton: true }],
  },
  {
    q: "Do you make videos for social media?",
    a:
      "Yes, we do assist with marketing materials, and our support goes far beyond simply handing over the finished drama. We create tailored promotional assets that match your platform’s style and viewer behavior. This includes short high impact trailers designed for vertical viewing, eye catching thumbnails that improve click through rates.",
  },
];

const SERVICES = [
  { title: "Vertical Drama Productions", href: "/vertical-drama" },
  { title: "Vertical Commercial Production", href: "/vertical-commercial" },
  { title: "Vertical Drama Line Production services", href: "/line-production" },
  { title: "Licensing & Content Partnerships", href: "/licensing-content" },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi! I'm the Sea Star Support Agent. How can I assist you?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showAllQuick, setShowAllQuick] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const savedYRef = useRef<number>(0);

  useEffect(() => {
    if (isOpen) {
      savedYRef.current = window.scrollY || document.documentElement.scrollTop || 0;
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedYRef.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      const prev = savedYRef.current ?? 0;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, prev);
    }
    return () => {
      const prev = savedYRef.current ?? 0;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, prev);
    };
  }, [isOpen]);

  useEffect(() => {
    const el = messagesRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
  }, [messages, isOpen]);

  const pushBotMessage = (text: string, actions?: Msg["actions"]) => {
    setMessages((m) => [...m, { from: "bot", text, actions }]);
  };
  const pushUserMessage = (text: string) => {
    setMessages((m) => [...m, { from: "user", text }]);
  };

  const handlePredefinedClick = (q: string) => {
    const found = PREDEFINED_QAS.find((p) => p.q.toLowerCase() === q.toLowerCase());
    if (!found) return;
    setInput("");
    pushUserMessage(found.q);
    // push exact answer (preserve newlines)
    pushBotMessage(found.a, found.actions);
  };

const detectAndReturnActions = (text: string) => {
  const t = text.toLowerCase();
  const actions: Msg["actions"] = [];


  if (
    /\b(contact|reach|get in touch|how to contact)\b/.test(t) ||
    /\b(service|services|hire|work with you|get services)\b/.test(t)
  ) {
    actions.push({ label: "Contact Us", href: "/contact", asButton: true });
  }

  
  if (/\b(licen|license|licensing|rights|sound|music)\b/.test(t)) {
    actions.push({
      label: "Licensing & Partnerships",
      href: "/licensing-content",
      asButton: true,
    });
  }

  
  if (/\b(vertical|drama|commercial|line production)\b/.test(t)) {
    SERVICES.forEach((s) =>
      actions.push({ label: s.title, href: s.href, asButton: true })
    );
  }

  return actions.length ? actions : undefined;
};


  // const detectAndReturnActions = (text: string) => {
  //   const t = text.toLowerCase();
  //   const actions: Msg["actions"] = [];
  //   if (/\b(contact|reach|get in touch|how to contact)\b/.test(t)) {
  //     actions.push({ label: "Contact Us", href: "/contact", asButton: true });
  //   }
  //   if (/\b(licen|license|licensing|rights|sound|music)\b/.test(t)) {
  //     actions.push({ label: "Licensing & Partnerships", href: "/licensing-content", asButton: true });
  //   }
  //   if (/\b(vertical|drama|commercial|line production)\b/.test(t)) {
  //     SERVICES.forEach((s) => actions.push({ label: s.title, href: s.href, asButton: true }));
  //   }
  //   return actions.length ? actions : undefined;
  // };

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    pushUserMessage(trimmed);
    setInput("");
    setIsLoading(true);
    const local = PREDEFINED_QAS.find((p) => p.q.toLowerCase() === trimmed.toLowerCase());
    const detectedActions = detectAndReturnActions(trimmed);
    if (local) {
      pushBotMessage(local.a, [...(local.actions ?? []), ...(detectedActions ?? [])]);
      setIsLoading(false);
      return;
    }
    if (detectedActions) {
      pushBotMessage("I found some helpful links while I look that up:", detectedActions);
    }
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      pushBotMessage(data?.reply ?? "Sorry, I couldn't find an answer. Please contact us.", detectedActions);
    } catch {
      pushBotMessage("Sorry, something went wrong. Please try again or contact us.", [
        { label: "Contact Us", href: "/contact", asButton: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleMessagesWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
  };

  useEffect(() => {
    const el = messagesRef.current;
    if (!el) return;
    const onTouchMove = (ev: TouchEvent) => {
      ev.stopPropagation();
    };
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => el.removeEventListener("touchmove", onTouchMove);
  }, [isOpen]);

  const renderMessage = (msg: Msg, i: number) => {
    return (
      <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"} px-1`}>
        <div
          className={`px-4 py-3 rounded-2xl max-w-[85%] text-sm md:text-base font-medium leading-relaxed shadow ${
            msg.from === "user" ? "bg-[#F05A28] text-white" : "bg-gray-800 text-gray-100"
          }`}
          style={{
            borderBottomRightRadius: msg.from === "user" ? 6 : 16,
            borderBottomLeftRadius: msg.from === "user" ? 16 : 6,
            whiteSpace: "pre-wrap",
          }}
        >
          <div>{msg.text}</div>
          {msg.actions && msg.actions.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {msg.actions.map((a, idx) => (
                <Link key={idx} href={a.href} onClick={() => setIsOpen(false)}>
                  <button
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-shadow"
                    style={{
                      backgroundColor: "#F05A28",
                      color: "#fff",
                      boxShadow: "0 2px 6px rgba(240,90,40,0.18)",
                    }}
                    aria-label={a.label}
                  >
                    {a.label}
                  </button>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((s) => !s)}
        className="fixed bottom-6 right-6 p-4 rounded-full shadow-2xl z-50 transition-all duration-300"
        style={{ backgroundColor: "#F05A28" }}
        aria-label="Open chat"
      >
        <MessageCircle size={28} color="#ffffff" strokeWidth={2.2} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 w-96 h-[520px] max-w-[calc(100vw-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50"
            style={{ backgroundColor: "#111111" }}
          >
  <div
  className="p-4 text-lg font-bold text-white flex items-center justify-between"
  style={{ backgroundColor: "#F05A28" }}
>
  <div className="flex items-center gap-3">
    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
    Sea Star Support
  </div>

  {/* CUT / CLOSE ICON */}
  <button
    onClick={() => setIsOpen(false)}
    className="p-1 rounded-md hover:bg-black/20 transition"
    aria-label="Close chat"
  >
    <X size={22} strokeWidth={2.2} />
  </button>
</div>

{/* ===== REPLACE QUICK-QUESTIONS AREA WITH THIS BLOCK ===== */}
<div className="p-3 border-b border-gray-800 bg-gray-900 flex-none">
  <div className="flex items-center justify-between mb-2">
    <div className="text-sm text-gray-300 font-medium">Quick questions</div>
    <div className="flex items-center gap-2">
      <div className="text-xs text-gray-300/80 px-2 py-0.5 bg-white/3 rounded">
        {Math.min(4, PREDEFINED_QAS.length)}/{PREDEFINED_QAS.length}
      </div>
      <button
        onClick={() => setShowAllQuick((s) => !s)}
        className="px-2 py-1 text-sm rounded-md bg-transparent text-white/80 hover:text-white"
        aria-label={showAllQuick ? "Show less quick questions" : "Show more quick questions"}
      >
        {showAllQuick ? "Show less" : "More"}
      </button>
    </div>
  </div>

  <div
    className="relative scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent"
    style={{
      maxHeight: showAllQuick ? 220 : 110,
      overflowY: "auto",
      paddingRight: 8,
      WebkitOverflowScrolling: "touch",
      overscrollBehavior: "contain",
      touchAction: "pan-y",
    }}
    onWheel={(e) => {
      // ensure wheel scroll stays inside this container
      e.stopPropagation();
      // allow native scrolling (don't preventDefault)
    }}
    tabIndex={0}
    aria-label="Quick questions list"
  >
    <div className="grid grid-cols-2 gap-2 px-0">
      {(showAllQuick ? PREDEFINED_QAS : PREDEFINED_QAS.slice(0, 4)).map((p) => (
        <button
          key={p.q}
          onClick={() => handlePredefinedClick(p.q)}
          className="text-left px-2 py-2 rounded-lg bg-gray-800 hover:bg-[#1f1f1f] focus:outline-none transition"
          aria-label={p.q}
          style={{ border: "1px solid rgba(255,255,255,0.04)", minHeight: 48 }}
        >
          <div className="text-xs text-gray-300 font-semibold leading-snug">{p.q}</div>
          <div
            className="text-[12px] text-gray-400 mt-1"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {p.a}
          </div>
        </button>
      ))}
    </div>

    {!showAllQuick && PREDEFINED_QAS.length > 4 && (
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 28,
          background: "linear-gradient(180deg, rgba(17,17,17,0), rgba(17,17,17,0.85))",
          pointerEvents: "none",
        }}
      />
    )}
  </div>

  <div className="flex items-center justify-between mt-2">
    <details className="text-sm">
      <summary className="px-3 py-1 rounded-lg bg-white/5 text-white cursor-pointer select-none">Services</summary>
      <div className="mt-2 flex flex-col gap-2">
        {SERVICES.map((s) => (
          <Link key={s.href} href={s.href} onClick={() => setIsOpen(false)} className="px-3 py-1 rounded-md bg-white/5 text-white text-left">
            {s.title}
          </Link>
        ))}
      </div>
    </details>

    <div className="text-xs text-gray-400">Tip: click a question to get instant answer</div>
  </div>
</div>
{/* ===== END REPLACEMENT ===== */}



            <div
              ref={messagesRef}
              onWheel={handleMessagesWheel}
              className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent"
              style={{
                overscrollBehavior: "contain",
                WebkitOverflowScrolling: "touch",
                touchAction: "pan-y",
              }}
            >
              {messages.map((m, i) => renderMessage(m, i))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-800 px-4 py-3 rounded-2xl text-sm text-gray-400 flex items-center gap-2">
                    <span className="flex space-x-1">
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                    Typing...
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 border-t border-gray-700 bg-gray-900">
              <div className="flex gap-2 items-end">
                <textarea
                  ref={textareaRef}
                  className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200 text-base leading-relaxed resize-none overflow-y-auto"
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = "auto";
                    e.target.style.height = `${e.target.scrollHeight}px`;
                  }}
                  onKeyDown={handleKeyPress}
                  disabled={isLoading}
                  rows={1}
                  style={{ maxHeight: "120px" }}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => sendMessage()}
                  disabled={isLoading || !input.trim()}
                  className="p-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "#F05A28" }}
                  aria-label="Send message"
                >
                  <Send size={20} color="#ffffff" strokeWidth={2.2} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
