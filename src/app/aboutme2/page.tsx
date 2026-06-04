'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const IntelAboutSection = () => {
  const benefits = [
    {
      title: 'AI tools to create faster',
      desc: 'Unlock peak productivity.',
    },
    {
      title: 'Time-saving AI assistance',
      desc: 'Automate your workflows.',
    },
    {
      title: 'Built-in data protections',
      desc: 'Security at the core.',
    },
  ];

  return (
    <section className="relative w-full min-h-[500px] overflow-hidden flex items-center">
      
      {/* Background Image */}
      <Image
        src="/portf/mohan13bg.png"
        alt="Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Light Overlay */}
      <div className="absolute inset-0 bg-black/30 z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full grid md:grid-cols-2 gap-16 items-center">
        
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            More creative.
            <br />
            <span className="text-blue-400">
              More productive.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-xl">
            Harness the power of AI-ready hardware designed to accelerate your
            creative vision and business logic.
          </p>

          {/* Benefits */}
          <div className="grid sm:grid-cols-3 gap-6 pt-8">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="border-t-2 border-blue-500 pt-4 backdrop-blur-sm"
              >
                <h3 className="font-bold text-lg text-white">
                  {b.title}
                </h3>

                <p className="text-sm text-gray-300 mt-2">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IntelAboutSection;