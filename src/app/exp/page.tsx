import React from 'react';
import { Briefcase, MapPin, Code, Layers, Sparkles} from 'lucide-react';

export default function PortfolioPage() {
  // Experience data strictly mapped from your provided screenshot
  const currentCompany = {
    name: "Elegant Carve Infotech Private Limited",
    role: "Web Developer",
    duration: "1 Year of Experience",
    type: "Software company in Bengaluru, Karnataka",
    address: "1794 36/3, 27th Main Rd, near Power Station, 2nd Sector, IT Layout, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102",
    rating: "4.4 ★ (22 Google reviews)"
  };

  const skills = [
    "Next.js", "React", "TypeScript", "Tailwind CSS", 
    "JavaScript (ES6+)", "Node.js", "Git & GitHub", "UI Design"
  ];

  return (
    <section>
    <div className="relative min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-teal-500 selection:text-white overflow-x-hidden">
      
      {/* ── BACKGROUND WATERMARK DESIGN SYSTEM ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        {/* Giant Left Typography Watermark */}
        <div className="absolute top-[12%] -left-16 text-[14rem] md:text-[22rem] font-black text-slate-200/40 tracking-tighter uppercase leading-none transform -rotate-12 origin-top-left">
          DEV
        </div>

        {/* Giant Right Typography Watermark */}
        <div className="absolute top-[45%] -right-24 text-[12rem] md:text-[18rem] font-extrabold text-slate-200/30 tracking-widest uppercase transform rotate-90 origin-bottom-right">
          CODE
        </div>

        {/* Bottom Abstract Scale Graphic Watermark */}
        <div className="absolute bottom-10 left-10 text-[10rem] md:text-[15rem] font-bold text-slate-200/40 tracking-tight select-none">
          M<span className="text-slate-200/20">P</span>
        </div>

        {/* Soft Radial Gradients to give depth to the light background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-teal-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-[35%] left-[-200px] w-[600px] h-[600px] bg-gradient-to-r from-emerald-100/30 to-transparent rounded-full blur-3xl" />
      </div>

      {/* ── MAIN CONTENT LAYER ── */}
      <div className="relative z-10">
        
        {/* Hero Header Section */}
        <header className="max-w-5xl mx-auto px-6 pt-28 pb-16 flex flex-col items-start gap-4">
          <div className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-teal-200/60 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> Available for Infrastructure Building
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mt-2">
            Mohanprasath
          </h1>
          
          <p className="text-xl md:text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
            Web Developer
          </p>
          
          <p className="text-slate-600 max-w-2xl text-base md:text-lg leading-relaxed mt-2">
            High-performance web applications built from scratch. Specialized in dynamic client-side experiences, clean component-driven architecture, and responsive user interfaces.
          </p>
          
          <div className="flex flex-wrap gap-2 mt-4 max-w-xl">
            {skills.map((skill) => (
              <span key={skill} className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs md:text-sm text-slate-600 font-medium shadow-sm hover:border-slate-300 transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 pb-28 space-y-16">
          
          {/* Work Experience Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
              <Briefcase className="w-5 h-5 text-teal-600" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">Professional Journey</h2>
            </div>

            {/* Core Card with precise data from screenshot */}
            <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-200/60 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-100">
                    {currentCompany.duration}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-3 tracking-tight">
                    {currentCompany.role}
                  </h3>
                  <p className="text-slate-700 font-semibold text-base mt-1">
                    {currentCompany.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">
                    {currentCompany.type} • <span className="text-amber-500 font-semibold">{currentCompany.rating}</span>
                  </p>
                </div>
              </div>

              <hr className="border-slate-100 my-6" />

              {/* Scope Metrics */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Code className="w-4 h-4 text-emerald-600" /> Core Engineering & Architecture
                </h4>
                <ul className="space-y-3 text-slate-600 text-sm md:text-base pl-1">
                  <li className="flex items-start gap-3">
                    <span className="text-teal-500 mt-2 block w-1.5 h-1.5 rounded-full shrink-0 bg-teal-500" />
                    <span>Developed highly fluid frontend interfaces utilizing <strong>React hooks</strong> and <strong>Next.js rendering cycles</strong>.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-500 mt-2 block w-1.5 h-1.5 rounded-full shrink-0 bg-teal-500" />
                    <span>Engineered highly responsive stylesheets matching design logic flawlessly via modular <strong>Tailwind layouts</strong>.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-500 mt-2 block w-1.5 h-1.5 rounded-full shrink-0 bg-teal-500" />
                    <span>Maintained structured component trees and managed continuous integration cycles utilizing structured Git environments.</span>
                  </li>
                </ul>

                {/* Company Address Block mapped from image */}
                <div className="mt-8 pt-5 border-t border-slate-100 bg-slate-50/50 p-4 rounded-xl flex gap-3 items-start border-dashed border">
                  <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    <span className="font-bold block text-slate-700 mb-0.5">Verified Location Structure:</span>
                    {currentCompany.address}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Development Methodology Architecture Grid */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
              <Layers className="w-5 h-5 text-teal-600" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">Focus Frameworks</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/60 border border-slate-200/60 p-6 rounded-xl shadow-sm hover:bg-white transition-all">
                <h3 className="font-bold text-lg text-slate-900">System Optimization</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Building structured, zero-unnecessary-rerender React states while maximizing fast-loading server-side layouts.
                </p>
              </div>
              <div className="bg-white/60 border border-slate-200/60 p-6 rounded-xl shadow-sm hover:bg-white transition-all">
                <h3 className="font-bold text-lg text-slate-900">Adaptive Delivery</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Writing clean CSS architectures and semantic markup systems optimized for mobile viewports and global web access.
                </p>
              </div>
            </div>
          </section>

        </main>
        
      </div>
    </div>
    </section>
  );
}