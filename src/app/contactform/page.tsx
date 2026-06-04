"use client";

import React from "react";

export default function ContactForm() {
  return (
    <section className="min-h-screen bg-[#020b24] flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12">
        {/* Left Side */}
        <div>
          <span className="text-cyan-400 font-medium">
            CONTACT US
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-10">
  Let&apos;s Build Something Amazing Together
</h2>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="+91 9876543210"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm block mb-2">
                  Service Required
                </label>

                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition">
                  <option className="text-black">
                    Web Development
                  </option>
                  <option className="text-black">
                    UI/UX Design
                  </option>
                  <option className="text-black">
                    Digital Marketing
                  </option>
                  <option className="text-black">
                    SEO Services
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Project Details
              </label>

              <textarea
                
                placeholder="Tell us about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white outline-none resize-none focus:border-cyan-400 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-white font-semibold hover:scale-[1.02] transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-10">
          <h3 className="text-3xl font-bold text-white mb-8">
            Contact Information
          </h3>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                📧
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Email
                </h4>
                <p className="text-gray-400">
                  hello@yourcompany.com
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                📞
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Phone
                </h4>
                <p className="text-gray-400">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                📍
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Office Address
                </h4>
                <p className="text-gray-400 leading-7">
                  123 Business Avenue
                  <br />
                  Chennai, Tamil Nadu
                  <br />
                  India - 600001
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8">
              <h4 className="text-white font-semibold mb-3">
                Working Hours
              </h4>

              <p className="text-gray-400">
                Monday - Friday
              </p>

              <p className="text-cyan-400">
                9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}