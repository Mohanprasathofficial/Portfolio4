"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  GraduationCap,
  Film,
  Music,
  Video,
  User,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#f4f7fb] text-gray-900 overflow-hidden font-sans">
      
      {/* Soft Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-300/30 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-300/30 blur-[150px] animate-pulse delay-700" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#d1d5db20_1px,transparent_1px),linear-gradient(to_bottom,#d1d5db20_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* LEFT PROFILE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="relative group rounded-3xl p-[1.5px] bg-gradient-to-b from-blue-400 via-purple-400 to-pink-300 shadow-xl transition-all duration-300 hover:scale-[1.01]">
              
              <div className="relative rounded-[22px] bg-white overflow-hidden p-6 text-center border border-gray-200">
                
                {/* IMAGE */}
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-6 bg-gray-100 border border-gray-200">
               <Image
  src="/portf/mohan11.jpeg"
  alt="MOHANPRASATH S R"
  fill
  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
/>

                  <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" />
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500">
                  MOHANPRASATH S R
                </h1>

                <p className="text-blue-600 font-medium tracking-wide mt-1 uppercase text-sm">
                  Information Technology Developer
                </p>

                {/* CONTACT */}
                <div className="mt-6 space-y-3 text-left border-t border-gray-200 pt-6 text-sm text-gray-600">

                  <div className="flex items-center gap-3 hover:text-black transition-colors">
                    <MapPin size={18} className="text-purple-500" />
                    <span>Chennai, Tamil Nadu</span>
                  </div>

                  <a
                    href="mailto:srmprasath1304@gmail.com"
                    className="flex items-center gap-3 hover:text-blue-600 transition-colors"
                  >
                    <Mail size={18} className="text-blue-500" />
                    <span>srmprasath1304@gmail.com</span>
                  </a>

                  <a
                    href="tel:+917708391414"
                    className="flex items-center gap-3 hover:text-emerald-500 transition-colors"
                  >
                    <Phone size={18} className="text-emerald-500" />
                    <span>+91 77083 91414</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/mohanprasath-s-r-9b4033296"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 hover:text-blue-600 transition-colors"
                  >
                    <Linkedin size={18} className="text-sky-500" />
                    <span>linkedin.com/in/mohanprasath-s-r</span>
                  </a>

                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-7 space-y-10">

            {/* ABOUT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="space-y-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                About Me
              </span>

              <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                Designing the Future of Web Experiences
              </h2>

              <p className="text-gray-600 leading-relaxed text-lg">
                I am an Information Technology graduate passionate about
                building scalable, high-performance web applications.
                Combining clean architectural code with interactive user
                design patterns to create digital products that feel both
                intuitive and beautiful.
              </p>
            </motion.div>

            {/* EDUCATION */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-xl font-semibold text-gray-900">
                <GraduationCap className="text-blue-600" />
                <h3>Education</h3>
              </div>

              <div className="space-y-4">

                {/* COLLEGE */}
                <div className="relative p-5 rounded-2xl bg-white border border-gray-200 hover:border-blue-400 transition-colors shadow-sm">

                  <span className="absolute top-4 right-5 text-sm text-blue-600 font-medium bg-blue-100 px-2.5 py-0.5 rounded-full">
                    2020 - 2024
                  </span>

                  <h4 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">
                    B. Tech – Information Technology
                  </h4>

                  <p className="text-gray-500 text-sm mt-1">
                    EGS Pillay Engineering College, Nagapattinam
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 w-24 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: "82.2%" }}
                      />
                    </div>

                    <span className="text-xs text-gray-500 font-semibold">
                      Score: 82.2%
                    </span>
                  </div>
                </div>

                {/* SCHOOL */}
                <div className="p-5 rounded-2xl bg-white border border-gray-200 hover:border-purple-400 transition-colors shadow-sm">

                  <span className="float-right text-sm text-purple-600 font-medium bg-purple-100 px-2.5 py-0.5 rounded-full">
                    2020
                  </span>

                  <h4 className="text-lg font-bold text-gray-900">
                    HSSC (Higher Secondary)
                  </h4>

                  <p className="text-gray-500 text-sm mt-1">
                    National Higher Secondary School, Mannargudi
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 w-24 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: "70.83%" }}
                      />
                    </div>

                    <span className="text-xs text-gray-500 font-semibold">
                      Score: 70.83%
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* HOBBIES */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="space-y-4"
            >
              <div className="text-xl font-semibold text-gray-900">
                Hobbies & Creative Outlets
              </div>

              <div className="grid grid-cols-3 gap-4">

                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-gray-200 text-center hover:shadow-md transition-all group cursor-pointer"
                >
                  <Video
                    className="text-rose-500 group-hover:scale-110 transition-transform mb-2"
                    size={24}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Video Editing
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-gray-200 text-center hover:shadow-md transition-all group cursor-pointer"
                >
                  <Film
                    className="text-amber-500 group-hover:scale-110 transition-transform mb-2"
                    size={24}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Movies
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-gray-200 text-center hover:shadow-md transition-all group cursor-pointer"
                >
                  <Music
                    className="text-cyan-500 group-hover:scale-110 transition-transform mb-2"
                    size={24}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Music
                  </span>
                </motion.div>

              </div>
            </motion.div>

            {/* PERSONAL DETAILS */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
              className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm"
            >
              <div className="flex items-center gap-2 text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-3">
                <User size={20} className="text-purple-500" />
                <h3>Personal Credentials</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-600">

                <div className="flex justify-between border-b border-gray-100 py-1.5">
                  <span>Fathers Name</span>
                  <span className="text-gray-900 font-medium">RAJENDRAN</span>
                </div>

                <div className="flex justify-between border-b border-gray-100 py-1.5">
                  <span>Date of Birth</span>
                  <span className="text-gray-900 font-medium">
                    13.04.2003
                  </span>
                </div>

                <div className="flex justify-between border-b border-gray-100 py-1.5">
                  <span>Gender</span>
                  <span className="text-gray-900 font-medium">Male</span>
                </div>

                <div className="flex justify-between border-b border-gray-100 py-1.5">
                  <span>Nationality</span>
                  <span className="text-gray-900 font-medium">Indian</span>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}