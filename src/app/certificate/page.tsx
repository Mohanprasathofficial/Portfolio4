'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export default function CertificateSection() {
const x = useMotionValue(0);
const y = useMotionValue(0);

const rotateX = useTransform(y, [-100, 100], [15, -15]);
const rotateY = useTransform(x, [-100, 100], [-15, 15]);

const handleMouseLeave = () => {
  x.set(0);
  y.set(0);
};

<motion.div
  style={{ rotateX, rotateY }}
  onMouseLeave={handleMouseLeave}
>
  Content
</motion.div>

  return (
    <>
      <section className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative">

        {/* ── CLEAN LIGHT BACKGROUND SYSTEM ── */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-70"></div>

          {/* Light Emerald Fluid Orb */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-60"></div>

          {/* Light Teal Fluid Orb */}
          <div className="absolute top-1/2 -right-20 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

          {/* ── LEFT CONTENT FRAME ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-center lg:text-left"
          >
            {/* Soft Teal Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold text-teal-700 bg-teal-50 rounded-full border border-teal-200/60 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              Internship Completed
            </motion.div>

            {/* High-Contrast Light Headers */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight"
            >
              Web Development <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">
                Professional Certification
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-base md:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Proudly certified for successfully completing a rigorous
              1-month Web Development Internship at{' '}
              <strong className="text-slate-800 font-bold">
                Techoctanet Services Pvt Ltd
              </strong>
            </motion.p>

            {/* Meta Cards Setup */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-4 pt-4 max-w-md mx-auto lg:mx-0"
            >
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                  Recipient
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  Mohanprasath S R
                </span>
              </div>

              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                  Duration
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  Jan 2024 - Feb 2024
                </span>
              </div>
            </motion.div>

            {/* Call To Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start"
            >
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://verification.givemycertificate.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-6 py-3 rounded-xl text-white bg-teal-600 hover:bg-teal-700 font-medium shadow-md shadow-teal-600/10 transition-colors"
              >
                Verify Credentials
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex justify-center items-center px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium shadow-sm hover:bg-slate-50 transition-colors"
              >
                Download PDF
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ── RIGHT CONTAINER VIEWPORT ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center items-center"
          >
            {/* Card housing with dynamic border weight adjustment */}
            <div
              style={{
                transform: 'translateZ(40px)',
              }}
              className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 p-3 shadow-xl shadow-slate-200/60 aspect-[4/3] w-full"
            >
              <div className="relative w-full h-full overflow-hidden rounded-xl bg-slate-50">
                <Image
                  src="/portf/webdev.jpeg"
                  alt="Certificate Showcase"
                  fill
                  priority
                  className="object-contain p-1"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}