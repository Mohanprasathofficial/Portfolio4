"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import IndexNavbar from "@/navbar/IndexNavbar";
import IndexNavbar2 from "@/navbar/IndexNavbar2"
import Contactmap from "../contactmap/page";
import Contactform from "../contactform/page";
import Footer from "../footer";

export default function SchoolBanner() {
  return (
    <>
      {/* ================= BANNER ================= */}
      <section className="relative min-h-screen w-full bg-black">
        
        {/* NAVBAR */}
        <nav className="relative z-50">
          <div className="hidden lg:block">
            <IndexNavbar />
          </div>
          <div className="block lg:hidden">
            <IndexNavbar2 />
          </div>
        </nav>

        {/* BACKGROUND */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black z-20" />

          {/* ✅ FIXED IMAGE */}
          <Image
            src="/portf/expi.jpg"
            alt="NHSS"
            fill
            priority
            className="object-cover blur-[2px] grayscale-[30%] brightness-[50%]"
          />
        </div>

        {/* CONTENT */}
        <div className="relative z-30 h-screen flex flex-col items-center justify-center text-center px-6">
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-9xl font-black text-white tracking-tighter"
          >
           CONTACT US<br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1.5px white" }}
            >
              
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-[#b684ff] font-mono text-xs tracking-[0.5em] mt-4 uppercase"
          >
            
          </motion.p>
        </div>
     
      </section>
      <section>
        <Contactmap/>
      </section>
        <section>
        <Contactform/>
      </section>
      <section>
        <Footer/>
      </section>
    </>
  );
}