"use client";

import React from "react";
import Image from "next/image";

export default function ContactMapPage() {
  return (
    <>
   <section className="relative overflow-hidden bg-[#070012] flex items-center py-20">

  {/* Purple Glow */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-purple-500/40 blur-[180px] rounded-full" />

  {/* Blue Glow */}
  <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-blue-600/40 blur-[180px] rounded-full" />

  {/* Pink Glow */}
  <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-400/30 blur-[180px] rounded-full" />

  {/* Golden Glow */}
  <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-400/30 blur-[180px] rounded-full" />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#120023]/20 to-black/70" />

  <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-20">
    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Content */}
      <div>
        <p className="uppercase tracking-[3px] text-gray-300 text-xs mb-6">
          Hello! Where Listening
        </p>

        <h1 className="text-white font-bold leading-none">
        <span className="block text-6xl md:text-7xl">
  Let&apos;s talk
</span>

          <span className="block text-6xl md:text-7xl">
            about
          </span>

          <span className="block text-6xl md:text-7xl text-purple-300">
            your project
          </span>
        </h1>

        <div className="mt-12">
          <a
  href="#"
  className="inline-flex items-center gap-3 text-gray-300 uppercase text-sm tracking-wider hover:text-white transition"
>
  Sound good? Let&apos;s connect!
  <span>→</span>
</a>
        </div>
      </div>

      {/* Right Side Image */}
  <div className="relative flex justify-center">
  <Image
    src="/portf/contactphone.png"
    alt="Project Discussion"
    width={650}
    height={650}
    className="w-full max-w-[650px] object-contain"
    priority
  />
</div>

    </div>
  </div>
</section>
    <main
      style={{
        width: '99vw',
        height: '50vh',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
      }}
    >
      <iframe
        title="Location Map"
        src="https://maps.google.com/maps?q=10.542555944172893,79.83771409564194&z=17&output=embed"
        width="100%"
        height="100%"
        style={{
          border: 0,
        }}
        loading="lazy"
        allowFullScreen
      />
    </main>
    </>
  );
}
