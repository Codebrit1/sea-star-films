"use client";
import Cursor from "@/components/common/Cursor";
import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.06, smoothWheel: true, syncTouch: true }}>
      
      {children}
    </ReactLenis>
  );
}