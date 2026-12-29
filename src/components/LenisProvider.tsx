"use client";
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -90 },
      lerp: 0.05,
      respectReducedMotion: true,
    });

    return () => lenis.destroy();
  }, []);

  return children;
}

