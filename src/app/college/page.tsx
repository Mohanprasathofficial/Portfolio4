"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import IndexNavbar from "@/navbar/IndexNavbar";
import IndexNavbar2 from "@/navbar/IndexNavbar2";
import Grouppic from "../grouppic/page";
import Lifecycle from "../lifecycle/page";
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
            src="/portf/egs.jpeg"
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
            EGS <br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1.5px white" }}
            >
              Pillay Engineering College
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-[#b684ff] font-mono text-xs tracking-[0.5em] mt-4 uppercase"
          >
            An Autonomous
          </motion.p>
        </div>
      </section>
          <section className="mx-auto container px-20">
      <div className="flex flex-col md:flex-row items-center gap-8 p-10">
        {/* Left Side: Animated Image */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <Image 
            src="/portf/mohan1.jpeg" 
            width={500} 
            height={500} 
            alt="College Life" 
            className="rounded-lg shadow-xl"
          />
        </motion.div>

        {/* Right Side: Animated Text */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-4xl font-extrabold mb-6 text-gray-800">The Journey of a College Life</h2>
          <p className="text-lg leading-relaxed text-gray-600 mb-4">
            College life is a profound transition from the protected environment of school to a world of independence and self-discovery. It is a roller-coaster ride where nervousness meets excitement as students develop new skills and professional talents.
          </p>
          <p className="text-lg leading-relaxed text-gray-600">
            For a student who has completed this journey, the feeling is bittersweet a mix of pride in their growth and nostalgia for the late-night studies and lifelong friendships made. It is the foundation upon which your future is built .
          </p>
          <br></br>
          <p className="text-lg leading-relaxed text-gray-600">
            Friendship is a relationship defined by mutual affection and represents a bond stronger than a simple acquaintance. It is characterized by honesty, mutual benefit, and the simple joy of spending time getting to know another person</p>
          <br></br>
          <p className="text-lg leading-relaxed text-gray-600">
           A professor is a senior faculty member and academic of the highest rank at a university or institution of higher education. Unlike general teachers, professors typically focus on advanced instruction, original research, and the supervision of graduate students
          </p>
        </motion.div>
      </div>
    </section>
      {/* ================= NEXT SECTION ================= */}
      <section className="w-full bg-white">
        <Grouppic />
      </section>
      <section>
        <Lifecycle/>
      </section>
        <section>
              <Footer/>
            </section>
    </>
  );
}