"use client";
import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import gsap from "gsap";

export default function HeroRippleImage() {
  const rippleRef = useRef<HTMLDivElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const moveXRef = useRef<((value: number) => void) | null>(null);
  const moveYRef = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    const pointer = pointerRef.current;
    const updateMaskPosition = () => {
      const element = rippleRef.current;
      if (!element) return;
      element.style.setProperty("--ripple-x", `${pointer.x}px`);
      element.style.setProperty("--ripple-y", `${pointer.y}px`);
    };
    moveXRef.current = gsap.quickTo(pointer, "x", { duration: 0.055, ease: "power3.out", onUpdate: updateMaskPosition });
    moveYRef.current = gsap.quickTo(pointer, "y", { duration: 0.055, ease: "power3.out", onUpdate: updateMaskPosition });
    return () => {
      gsap.killTweensOf(pointer);
      moveXRef.current = null;
      moveYRef.current = null;
    };
  }, []);
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function moveRipple(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const element = rippleRef.current;
    if (!element) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (moveXRef.current && moveYRef.current) {
      moveXRef.current(x);
      moveYRef.current(y);
    } else {
      element.style.setProperty("--ripple-x", `${x}px`);
      element.style.setProperty("--ripple-y", `${y}px`);
    }
  }

  function rippleIn(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    moveRipple(event);
    const ripple = rippleRef.current;
    const displacement = displacementRef.current;
    const turbulence = turbulenceRef.current;
    if (!ripple || !displacement || !turbulence || reducedMotion()) return;

    gsap.to(ripple, { "--ripple-radius": "165px", duration: 0.38, ease: "power3.out", overwrite: "auto" });
    gsap.to(displacement, { attr: { scale: 32 }, duration: 0.5, ease: "power2.out", overwrite: "auto" });
    gsap.to(turbulence, { attr: { baseFrequency: "0.014 0.05" }, duration: 0.65, ease: "sine.inOut", overwrite: "auto" });
  }

  function rippleOut() {
    const ripple = rippleRef.current;
    const displacement = displacementRef.current;
    const turbulence = turbulenceRef.current;
    if (!ripple || !displacement || !turbulence) return;
    gsap.to(ripple, { "--ripple-radius": "0px", duration: 0.3, ease: "power2.in", overwrite: "auto" });
    gsap.to(displacement, { attr: { scale: 0 }, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    gsap.to(turbulence, { attr: { baseFrequency: "0.006 0.018" }, duration: 0.45, ease: "sine.out", overwrite: "auto" });
  }

  return <>
    <svg className="ripple-defs" aria-hidden="true" focusable="false">
      <filter id="raagyatra-water-ripple" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence ref={turbulenceRef} type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="8" result="water" />
        <feDisplacementMap ref={displacementRef} in="SourceGraphic" in2="water" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <div className="hero-ripple-stage" aria-hidden="true" onPointerEnter={rippleIn} onPointerMove={moveRipple} onPointerLeave={rippleOut}>
      <div className="hero-photo hero-ripple-base" />
      <div ref={rippleRef} className="hero-photo hero-ripple-distorted" />
    </div>
  </>;
}



