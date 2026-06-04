"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const certificates = [
  {
    id: 1,
    title: "CCNA Training Completion",
    issuer: "Besant Technologies",
    date: "05-01-2025",
    certId: "BDZ-108180",
    category: "Networking",
    image: "/portf/ccna.png", 
    description: "Comprehensive validation of Cisco enterprise network architectures, routing protocols, switching basics, and IP services security.",
    specs: ["OSPFv3 / EIGRP", "IPv4 & IPv6 Subnetting", "VLAN / Trunking Switching"]
  },
  {
    id: 2,
    title: "Cloud Computing Foundations",
    issuer: "Besant Technologies",
    date: "2024",
    certId: "VLD-99210",
    category: "AWS & Cloud",
    image: "/portf/aws1.png", 
    description: "Deep dive into virtualized infrastructure models, cloud storage abstractions, identity management, and SaaS deployment principles.",
    specs: ["IAM Policies", "VPC Architecture", "S3 Storage Classes"]
  },
  {
    id: 3,
    title: "AWS Solutions Architect Professional",
    issuer: "Besant Technologies",
    date: "2025",
    certId: "AWS-SEC-776",
    category: "AWS & Cloud",
    image: "/portf/aws2.png",
    description: "Configuring multi-region highly resilient serverless stacks, optimizing edge caching nodes, and fault-tolerant global systems.",
    specs: ["Multi-Region DR", "AWS Lambda Serverless", "CloudFront CDN Edge"]
  },
  {
    id: 4,
    title: "Advanced DevOps Engineering",
    issuer: "Besant Technologies",
    date: "2025",
    certId: "DO-MASTER-881",
    category: "DevOps",
    image: "/portf/devo.png", 
    description: "Automating application delivery via infrastructure as code, container orchestration engines, and high-velocity continuous integration workflows.",
    specs: ["Kubernetes (K8s)", "Terraform IaC", "GitHub Actions CI/CD"]
  }
];

export default function CertificatePage() {
  const [activeId, setActiveId] = useState(1);
  const [imageError, setImageError] = useState<Record<number, boolean>>({});

  const activeCertificate = certificates.find(cert => cert.id === activeId) || certificates[0];

  const handleImageError = (id: number) => {
    setImageError(prev => ({ ...prev, [id]: true }));
  };

  return (
    <main>
      <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-indigo-600 selection:text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 relative">
            
            {/* LEFT SIDE: STICKY PICTURE FRAMER */}
            <div className="lg:col-span-5 lg:sticky lg:top-8 lg:self-start pt-12 lg:pt-24 pb-4">
              <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl shadow-slate-200/60 group">
                
                {/* The Box/Grid Checked Pattern Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-60 z-0" />
                
                <AnimatePresence mode="wait">
                  {!imageError[activeCertificate.id] ? (
                    <motion.img
                      key={activeCertificate.id}
                      src={activeCertificate.image}
                      alt={activeCertificate.title}
                      initial={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="w-full h-full object-cover relative z-10"
                      onError={() => handleImageError(activeCertificate.id)}
                    />
                  ) : (
                    /* Minimalist Fallback Asset Frame */
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50 z-10">
                      <div className="w-12 h-12 rounded-2xl border border-slate-200 bg-white flex items-center justify-center text-slate-400 mb-3 shadow-sm">
                        📄
                      </div>
                      <span className="text-[11px] uppercase font-mono tracking-widest text-slate-400 font-bold">Document Asset Frame</span>
                      <span className="text-[10px] font-mono text-indigo-600 mt-1 font-semibold">{activeCertificate.certId}</span>
                    </div>
                  )}
                </AnimatePresence>

               <div className="absolute top-4 left-4 z-20 bg-white/90 border border-slate-200/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase text-indigo-600 font-bold shadow-sm">
  {activeCertificate.category}
</div>
              </div>
            </div>

            {/* RIGHT SIDE: SCROLLABLE TEXT */}
            <div className="lg:col-span-7 py-12 lg:py-24 flex flex-col justify-center">
              <div className="mb-12 border-b border-slate-200 pb-8">
                <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight uppercase leading-none">
                  cloud computing <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-500">
                    besant technologies
                  </span><br/>
                  <span className="text-xs font-mono tracking-[0.3em] text-indigo-600 uppercase block mb-2 font-bold">chennai</span>
                </h1>
              </div>

              <div className="space-y-4">
                {certificates.map((cert) => {
                  const isActive = activeId === cert.id;

                  return (
                    <div
                      key={cert.id}
                      onMouseEnter={() => setActiveId(cert.id)}
                      onClick={() => setActiveId(cert.id)}
                      className={`text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                        isActive 
                          ? 'bg-white border-indigo-200 shadow-lg shadow-indigo-100/40' 
                          : 'bg-transparent border-slate-200/60 hover:border-slate-300 hover:bg-white/40'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 mb-2">
                        <span className={`tracking-wider uppercase font-bold ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                          {cert.issuer}
                        </span>
                        <span className="font-semibold">[{cert.date}]</span>
                      </div>

                      <h3 className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-slate-900' : 'text-slate-700'
                      }`}>
                        {cert.title}
                      </h3>

                      <div className={`grid transition-all duration-500 ease-in-out overflow-hidden ${
                        isActive ? 'grid-rows-[1fr] opacity-100 pt-3' : 'grid-rows-[0fr] opacity-0'
                      }`}>
                        <div className="overflow-hidden space-y-4">
                          <p className="text-sm text-slate-500 font-sans leading-relaxed">
                            {cert.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {cert.specs.map((spec, i) => (
                              <span 
                                key={i} 
                                className="text-[10px] font-mono font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md border border-slate-200/60"
                              >
                                ✓ {spec}
                              </span>
                            ))}
                          </div>

                          <div className="pt-3 flex justify-between items-center border-t border-slate-100 text-[10px] font-mono">
                            <span className="text-slate-400 font-medium">ID Reference: {cert.certId}</span>
                            <a 
                              href="#verify" 
                              className="text-indigo-600 hover:text-indigo-700 font-bold tracking-widest uppercase inline-flex items-center gap-1 group"
                            >
                              Verify Link
                              <span className="transform group-hover:translate-x-0.5 transition-transform">→</span>
                            </a>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}