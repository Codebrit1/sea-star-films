import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const cursor = useRef<HTMLDivElement | null>(null);

  const getInitialEnabled = () => {
    if (typeof window === "undefined") return false;
    const hasFinePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    return Boolean(hasFinePointer && !isTouch);
  };

  const [enabled, setEnabled] = useState<boolean>(getInitialEnabled);

  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) return;

    const mq = window.matchMedia("(pointer: fine)");
    const handler = () => {
      const next = Boolean(mq.matches && !("ontouchstart" in window) && navigator.maxTouchPoints === 0);
      setEnabled((prev) => (prev === next ? prev : next));
    };

    mq.addEventListener?.("change", handler);
    if (!mq.addEventListener) (mq ).addListener?.(handler);

    return () => {
      mq.removeEventListener?.("change", handler);
      if (!mq.removeEventListener) (mq ).removeListener?.(handler);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = cursor.current;
    if (!el) return;

    document.documentElement.style.cursor = "none";

    const move = (e: MouseEvent) =>
      gsap.to(el, { x: e.clientX - 15, y: e.clientY - 15, duration: 0.12, ease: "power3.out" });

    const grow = () => gsap.to(el, { scale: 1.3, duration: 0.2, ease: "power2.out" });
    const shrink = () => gsap.to(el, { scale: 1, duration: 0.25, ease: "power2.out" });

    window.addEventListener("mousemove", move);
    const interactive = Array.from(document.querySelectorAll<HTMLElement>("a, button, .interactive"));
    interactive.forEach((i) => {
      i.addEventListener("mouseenter", grow);
      i.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.style.cursor = "";
      interactive.forEach((i) => {
        i.removeEventListener("mouseenter", grow);
        i.removeEventListener("mouseleave", shrink);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursor} aria-hidden style={{ position: "fixed", top: 0, left: 0, width: 30, height: 30, borderRadius: "50%", border: "2px solid #F05A28", pointerEvents: "none", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", transform: "translate3d(0,0,0)" }}>
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ccc" }} />
    </div>
  );
}
