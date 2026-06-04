"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Typed from "typed.js";

export default function EnhancedHero() {
  const typedEl = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [show, setShow] = useState(false);

  // Intersection Observer for smooth content reveal triggers
  useEffect(() => {
    setIsMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // TypedJS text cycle configuration
  useEffect(() => {
    if (!isMounted || !typedEl.current) return;

    const typed = new Typed(typedEl.current, {
      strings: ["creators.", "editors.", "developers."],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1200,
      loop: true,
    });

    return () => {
      typed.destroy();
    };
  }, [isMounted]);

  return (
    <>
      <style jsx global>{`
        @font-face {
          font-family: "monument_extendedregular";
          src: url("https://www.yudiz.com/codepen/photography-banner/monumentextended-regular.woff2") format("woff2");
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: "Extenda Trial 20 Micro";
          src: url("https://www.yudiz.com/codepen/photography-banner/Extenda-20Micro.woff2") format("woff2");
          font-weight: 300;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: "Extenda Trial 30 Deca";
          src: url("https://www.yudiz.com/codepen/photography-banner/Extenda-30Deca.woff2") format("woff2");
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        /* Ambient floating effect for the backdrop artwork */
        @keyframes ambientFloat {
          0%, 100% { transform: translateY(0) scale(1.22); }
          50% { transform: translateY(-12px) scale(1.25); }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slideInLeft {
          animation: slideInLeft 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        /* Setup Component Canvas */
        .enhanced-hero-container {
          overflow: hidden !important;
          margin: 0;
          background-color: #0b0f19;
          background-image: url("https://www.yudiz.com/codepen/photography-banner/frame.png");
          position: relative;
          height: 100vh;
          height: 100svh;
          min-height: 750px;
          max-height: 950px;
          user-select: none;
        }

        .hero-layout-grid {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 10;
          padding: 0 50px;
          gap: 20px;
        }

        /* Left Side Typography Column - Balanced Frame Split */
        .brand-text-column {
          width: 48%;
          padding-left: 10px;
          z-index: 20;
          flex-shrink: 0;
        }

        .brand-text-column h2 {
          font-family: "monument_extendedregular";
          font-size: 14px;
          text-transform: uppercase;
          color: #f1e728;
          margin-bottom: 18px;
          letter-spacing: 2.5px;
          opacity: 0.9;
        }

        /* BIGGER TEXT SIZE */
        .brand-text-column h1 {
          margin: 0;
          color: #ffffff;
          font-family: "Extenda Trial 30 Deca";
          font-size: clamp(64px, 8.5vw, 125px);
          line-height: 0.88;
          font-weight: normal;
          text-transform: uppercase;
          letter-spacing: -1px;
          text-shadow: 0 6px 25px rgba(0,0,0,0.45);
        }

        .brand-text-column h1 .dynamic-row {
          color: #ffffff;
          display: block;
          margin-top: 8px;
        }

        .brand-text-column h1 .typed-target {
          color: #f1e728;
        }

        .brand-text-column p {
          width: 90%;
          margin: 24px 0 0;
          color: #9ca3af;
          font-size: 14px;
          line-height: 1.75;
          font-family: "monument_extendedregular";
        }

        /* Call To Action Interaction */
        .interactive-cta {
          margin: 40px 0 0;
          font-size: 48px;
          line-height: 1;
          color: #ffffff;
          text-transform: uppercase;
          font-family: "Extenda Trial 20 Micro";
          font-weight: 300;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .interactive-cta:hover {
          color: #f1e728;
        }

        .interactive-cta .label-text {
          position: relative;
        }

        .interactive-cta .label-text::before {
          position: absolute;
          content: "";
          left: 0;
          bottom: 2px;
          width: 100%;
          height: 2px;
          background-color: currentColor;
          transform: scaleX(1);
          transition: transform 300ms ease-in-out;
          transform-origin: 0 0;
        }

        .interactive-cta:hover .label-text::before {
          transform: scaleX(0);
          transform-origin: 100% 100%;
        }

        .interactive-cta .arrow-icon-wrapper {
          height: 28px;
          width: 28px;
          position: relative;
          overflow: hidden;
        }

        .interactive-cta .arrow-icon-wrapper::before,
        .interactive-cta .arrow-icon-wrapper::after {
          position: absolute;
          content: "";
          background-color: #f1e728;
          transition: all cubic-bezier(0.16, 1, 0.3, 1) 0.4s;
        }

        .interactive-cta .arrow-icon-wrapper::before { height: 2px; width: 100%; top: 0; right: 0; }
        .interactive-cta .arrow-icon-wrapper::after { width: 2px; height: 100%; top: 0; right: 0; }
        .interactive-cta:hover .arrow-icon-wrapper::before { width: 55%; }
        .interactive-cta:hover .arrow-icon-wrapper::after { height: 55%; }

        .interactive-cta .arrow-icon-wrapper span {
          background-color: #f1e728;
          height: 2px;
          width: 100%;
          display: inline-block;
          transform: rotate(-45deg) translate(-2px, -1px);
          transform-origin: right top;
          position: absolute;
          top: 0;
          left: 0;
        }

        /* BIGGER IMAGE SIDE COLUMN - Expanded to 52% */
        .portrait-display-column {
          width: 52%;
          height: 95%;
          position: relative;
          z-index: 5;
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
        }

        .giant-portrait-canvas {
          position: relative;
          width: 100%;
          height: 100%;
          max-height: 850px;
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
          z-index: 10;
        }

        .backdrop-ambiance-layer {
          position: absolute;
          bottom: -1%;
          right: -2%;
          width: 100%;
          height: 94%;
          z-index: 11;
          opacity: 0.38;
          mix-blend-mode: screen;
          animation: ambientFloat 7s ease-in-out infinite;
        }

        .foreground-portrait-layer {
          position: relative;
          width: 100%;
          height: 96%;
          z-index: 12;
        }

        /* Abstract Accent Elements */
        .wave-line-accent {
          position: absolute;
          top: 50px;
          right: 30px;
          width: 280px;
          height: 80px;
          z-index: 2;
          opacity: 0.25;
          pointer-events: none;
        }

        .orbit-ring-accent {
          position: absolute;
          bottom: 60px;
          left: -20px;
          z-index: 15;
          width: 170px;
          aspect-ratio: 1/1;
          opacity: 0.65;
          pointer-events: none;
        }

        .orbit-ring-accent :global(img) {
          height: 100%;
          width: 100%;
          animation: steady-rotate 28s linear infinite;
        }

        @keyframes steady-rotate {
          0% { transform: rotate(0); }
          100% { transform: rotate(360deg); }
        }

        /* Precise Component Responsive Design System */
        @media screen and (max-width: 1300px) {
          .brand-text-column h1 { font-size: clamp(54px, 7.5vw, 100px); }
          .hero-layout-grid { padding: 0 30px; }
        }

        @media screen and (max-width: 1100px) {
          .brand-text-column { width: 45%; }
          .portrait-display-column { width: 55%; }
        }

        @media screen and (max-width: 992px) {
          .enhanced-hero-container { height: auto; max-height: none; min-height: auto; overflow-y: auto !important; }
          .hero-layout-grid { flex-direction: column; justify-content: center; height: auto; padding: 70px 24px; }
          .brand-text-column { width: 100%; padding-left: 0; text-align: center; }
          .brand-text-column p { margin: 20px auto; width: 100%; }
          .portrait-display-column { width: 100%; height: 550px; margin-top: 40px; }
          .giant-portrait-canvas { justify-content: center; }
          .backdrop-ambiance-layer { right: auto; width: 100%; }
          .wave-line-accent { top: -20px; right: 10%; }
          .orbit-ring-accent { left: 5%; bottom: 10px; width: 130px; }
        }

        @media screen and (max-width: 576px) {
          .hero-layout-grid { padding: 55px 16px; }
          .brand-text-column h1 { font-size: 50px; }
          .interactive-cta { font-size: 36px; }
          .portrait-display-column { height: 420px; }
          .wave-line-accent { width: 150px; }
          .orbit-ring-accent { width: 100px; }
        }
      `}</style>

      <div ref={containerRef} className="enhanced-hero-container text-white">
        {/* ENHANCED GRAPHIC ARENA BACKDROP */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/portf/keybanner.jpg"
            alt="Hero Canvas Backdrop"
            fill
            priority
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-[#0b0f19]/90" />
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-[#f1e728]/5 blur-[180px] rounded-full pointer-events-none" />
        </div>

        <main className="max-w-[1512px] mx-auto h-full relative z-10">
          <div className="hero-layout-grid">
            
            {/* LEFT LAYOUT: TEXT STACK */}
            <div className={`brand-text-column ${show ? "animate-slideInLeft" : "opacity-0"}`}>
              <h2>Development & Design Portfolio</h2>
              <h1>
                Mohanprasath S R
                <span className="dynamic-row">
                  we are <span ref={typedEl} className="typed-target"></span>
                </span>
              </h1>
              <p>
                Crafting performant web applications and bespoke motion interfaces. Fusing scalable backend technology architectures with fluid, intentional design systems.
              </p>
              <a href="#contact" className="interactive-cta">
                <span className="label-text">Start Project</span>
                <span className="arrow-icon-wrapper">
                  <span></span>
                </span>
              </a>
            </div>

            {/* RIGHT LAYOUT: COMPACT HERO SHOWCASE AREA */}
            <div className="portrait-display-column">
              {/* Dynamic Wave Element Accent */}
              <div className="wave-line-accent">
                <Image 
                  src="https://www.yudiz.com/codepen/photography-banner/wave.svg" 
                  alt="Decorative Wave Vector" 
                  width={280} 
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="giant-portrait-canvas">
                {/* Layer 1: Enhanced Depth Backdrop (Animated) */}
                <div className="backdrop-ambiance-layer">
                  <Image
                    src="/portf/mybackimg.png"
                    alt="Bespoke Depth Element"
                    fill
                    sizes="(max-width: 992px) 100vw, 52vw"
                    className="object-contain"
                  />
                </div>

                {/* Layer 2: Main Focused Image Portrait */}
                <div className="foreground-portrait-layer">
                  <Image
                    src="/portf/mohandanner.png"
                    alt="Mohanprasath S R Showpiece Portrait"
                    fill
                    priority
                    sizes="(max-width: 992px) 100vw, 52vw"
                    className="object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)]"
                  />
                </div>
              </div>

              {/* Dotted Orbiting Ring Overlay */}
              <div className="orbit-ring-accent">
                <Image 
                  src="https://www.yudiz.com/codepen/photography-banner/dash-circle.svg" 
                  alt="Fine Geometry Dotted Track" 
                  width={170} 
                  height={170}
                />
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}