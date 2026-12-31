"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Lenis from "lenis";
import { Canvas } from "@react-three/fiber";
import Experience from "@/components/Experience";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, FileText, ShieldAlert, Cpu, Network, Activity, Send, Terminal, ShieldCheck, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { name: "CORE", id: "hero" },
  { name: "TRANSFORMER", id: "transformer" },
  { name: "ADVERSARIAL", id: "adversarial" },
  { name: "MOLECULAR", id: "molecular" },
  { name: "MEDICAL", id: "medical" },
  { name: "COMMAND", id: "command" },
  { name: "FORENSICS", id: "forensics" },
  { name: "TECH STACK", id: "techstack" },
  { name: "CONTACT", id: "contact" }
];

const HACKER_LOGS = [
  "SYSTEM STATUS: INITIALIZING SECURE OVERRIDE...",
  "DECRYPTING CORE VOID COMPASS SPLINES...",
  "PORT SCANNING VOID SOCKET 3000... [ACTIVE]",
  "ESTABLISHING HIGH-PERFORMANCE CUDA CHANNELS...",
  "BYPASSING SECURITY PROTOCOL: SAHYADRI_AUTH...",
  "INJECTING CGAN FEATURE-WISE ADVERSARIAL LAYERS...",
  "CALCULATING PHARMACOLOGICAL MOLECULAR GRAPHS...",
  "LUB-DUB CARDIOTOXIC AGENTS INITIALIZED...",
  "ATTEMPTING ROBOTIC SECURITY GATE BREACH...",
  "GATE SECURITY CODE DECRYPTED: 0x7FFA45E1"
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState(0);

  // Breach loader state
  const [loading, setLoading] = useState(true);
  const [breachProgress, setBreachProgress] = useState(0);
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const [terminalPhase, setTerminalPhase] = useState<"hacking" | "success">("hacking");
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click/touch outside handler to close dropdown seamlessly on mobile and desktop
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      // Calculate active section index based on scroll position
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      const index = Math.min(
        SECTIONS.length - 1,
        Math.max(0, Math.round(scrollY / height))
      );
      setActiveSection(index);
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Initial scroll lock during hacking
    if (loading) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loading]);

  // Handle Hacking Simulator Loading Sequence
  useEffect(() => {
    if (!loading) return;

    let logIndex = 0;
    const progressInterval = setInterval(() => {
      setBreachProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 4) + 2;
        if (next >= 100) {
          clearInterval(progressInterval);
          setTerminalPhase("success");
          setTimeout(() => {
            if (loaderRef.current) {
              gsap.to(loaderRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                onComplete: () => {
                  setLoading(false);
                }
              });
            } else {
              setLoading(false);
            }
          }, 1200); // Wait in successful state for extra epic visual impact
          return 100;
        }

        // Add matching logs as progress counts up
        const logThreshold = Math.floor((HACKER_LOGS.length - 1) * (next / 100));
        if (logThreshold >= logIndex) {
          setActiveLogs((prevLogs) => [...prevLogs, HACKER_LOGS[logIndex]]);
          logIndex++;
        }

        return next;
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, []);

  const handleNavClick = (index: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(index * window.innerHeight, {
        duration: 1.5,
      });
    } else {
      window.scrollTo({
        top: index * window.innerHeight,
        behavior: "smooth"
      });
    }
  };

  return (
    <main ref={containerRef} className="relative w-full h-[900vh] bg-[#050505] text-white overflow-x-hidden">
      {/* 3D Canvas - Fixed Background */}
      <div className="fixed top-0 left-0 w-full h-screen z-0">
        <Canvas 
          camera={{ position: [0, 0, 5], fov: 75 }}
          dpr={[1, 1.5]}
          gl={{ 
            antialias: false, 
            powerPreference: "high-performance",
            alpha: false,
            stencil: false,
            depth: true
          }}
        >
          <Suspense fallback={null}>
            <Experience gateOpen={!loading} />
          </Suspense>
        </Canvas>
      </div>

      {/* Futuristic Hacker Terminal Loader Overlay */}
      {loading && (
        <div 
          ref={loaderRef}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 backdrop-blur-md select-none pointer-events-auto font-mono"
        >
          {/* Neon Grid Backing & Scanline effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none animate-pulse" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/80 to-black pointer-events-none" />

          {/* Centered Hacking Interface */}
          <div className="w-full max-w-xl mx-4 bg-[#0c0d10]/95 border border-white/15 rounded-lg p-6 relative overflow-hidden shadow-2xl transition-all">
            {/* Header Terminal bar */}
            <div className="flex justify-between items-center border-b border-white/15 pb-3 mb-4 text-xs tracking-wider">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-amber-400 animate-pulse" />
                <span className="text-amber-300 font-bold">VOID_TERMINAL://BREACH_UTILITY.sh</span>
              </div>
              <span className="text-zinc-400 animate-pulse">● LIVE_PENTEST</span>
            </div>

            {/* Simulated Live Console Logs */}
            <div className="h-44 overflow-y-auto mb-6 text-[10px] sm:text-xs leading-relaxed space-y-1.5 scrollbar-none text-emerald-300 pr-2">
              <div>$ pranav_s_shetty --infiltrate --target=latent_void</div>
              <div>[OK] LINK SECURED TO NVIDIA RTX 3050 CUDA CORES</div>
              {activeLogs.map((log, index) => (
                <div key={index} className="flex gap-2">
                  <span className="text-amber-400 font-bold">&gt;</span>
                  <span>{log}</span>
                </div>
              ))}
              {terminalPhase === "hacking" && (
                <div className="flex items-center gap-1">
                  <span className="text-amber-400 font-bold">&gt;</span>
                  <span className="bg-emerald-400 w-1.5 h-3.5 inline-block animate-blink"></span>
                </div>
              )}
            </div>

            {/* High-tech custom breach progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className={terminalPhase === "success" ? "text-emerald-400" : "text-amber-300"}>
                  {terminalPhase === "success" ? "SECURITY BYPASSED - GATE OPEN" : "INJECTING EXPLOIT..."}
                </span>
                <span className={terminalPhase === "success" ? "text-emerald-400" : "text-amber-300"}>
                  {breachProgress}%
                </span>
              </div>
              <div className="w-full bg-zinc-900 h-2.5 rounded overflow-hidden border border-white/15 relative">
                <div 
                  className={`h-full transition-all duration-150 ${
                    terminalPhase === "success" ? "bg-emerald-400" : "bg-amber-400"
                  }`} 
                  style={{ width: `${breachProgress}%` }}
                />
              </div>
            </div>

            {/* Flash success banner */}
            {terminalPhase === "success" && (
              <div className="absolute inset-0 bg-zinc-950/90 border-2 border-emerald-400/70 rounded-lg flex flex-col items-center justify-center gap-3 backdrop-blur-sm animate-scale-up">
                <ShieldCheck size={48} className="text-emerald-400 animate-bounce" />
                <h3 className="text-xl sm:text-2xl font-bold tracking-widest text-emerald-300 text-center">
                  BREACH SUCCESSFUL
                </h3>
                <p className="text-xs text-zinc-200 uppercase tracking-widest">DISMANTLING SECURITY CORE...</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation Bar */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto flex items-center gap-2 md:gap-4 px-4 py-2.5 rounded-full border border-white/15 bg-[#0c0d10]/85 backdrop-blur-xl shadow-2xl max-w-[95%] overflow-visible transition-all duration-700 ${
        loading ? "opacity-0 -translate-y-12" : "opacity-100 translate-y-0"
      }`}>
        {/* CORE BUTTON */}
        <button
          onClick={() => handleNavClick(0)}
          className={`px-3 py-1 text-[9px] md:text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-full border cursor-pointer ${
            activeSection === 0
              ? "bg-amber-500/15 border-amber-400/60 text-amber-300 font-bold"
              : "border-transparent text-zinc-300 hover:text-white hover:bg-white/5"
          }`}
        >
          CORE
        </button>

        {/* PROJECTS Trigger Wrapper with Dropdown */}
        <div 
          ref={dropdownRef}
          className="relative"
          onMouseEnter={() => setProjectsDropdownOpen(true)}
          onMouseLeave={() => setProjectsDropdownOpen(false)}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setProjectsDropdownOpen(!projectsDropdownOpen);
            }}
            className={`px-3 py-1 text-[9px] md:text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-full border flex items-center gap-1 md:gap-1.5 cursor-pointer ${
              activeSection >= 1 && activeSection <= 6
                ? "bg-amber-500/15 border-amber-400/60 text-amber-300 font-bold"
                : "border-transparent text-zinc-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <span>PROJECTS</span>
            <ChevronDown 
              size={12} 
              className={`transition-transform duration-300 ${projectsDropdownOpen ? "rotate-180 text-amber-300" : "text-zinc-400"}`} 
            />
          </button>

          {/* Floating Dropdown */}
          <div 
            className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 rounded-xl border border-white/15 bg-[#0c0d10]/95 backdrop-blur-xl shadow-2xl p-1.5 flex flex-col gap-1 transition-all duration-300 origin-top pointer-events-auto ${
              projectsDropdownOpen 
                ? "opacity-100 scale-100 translate-y-0" 
                : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
            }`}
          >
            {SECTIONS.slice(1, 7).map((sec, subIdx) => {
              const idx = subIdx + 1; // actual index in main scroll
              const isActive = activeSection === idx;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    handleNavClick(idx);
                    setProjectsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg font-mono text-[9px] md:text-[10px] tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? "bg-amber-500/15 border-amber-400/50 text-amber-300 font-bold"
                      : "border-transparent text-zinc-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {sec.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* TECH STACK & CONTACT */}
        {SECTIONS.slice(7).map((sec, idx) => {
          const mainIdx = idx + 7;
          return (
            <button
              key={sec.id}
              onClick={() => handleNavClick(mainIdx)}
              className={`px-3 py-1 text-[9px] md:text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-full border cursor-pointer ${
                activeSection === mainIdx
                  ? "bg-amber-500/15 border-amber-400/60 text-amber-300 font-bold"
                  : "border-transparent text-zinc-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {sec.name}
            </button>
          );
        })}
      </nav>      {/* HTML Overlays over the scroll */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        {/* HERO SECTION */}
        <section 
          id="hero" 
          className={`h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-6 relative transition-all duration-1000 ease-out transform ${
            activeSection === 0 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-transparent pointer-events-none" />
          
          <div className="z-10 flex flex-col items-center text-center w-full max-w-4xl backdrop-blur-xl bg-[#0c0d10]/88 p-6 md:p-10 rounded-3xl border border-white/15 shadow-2xl mt-12">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-zinc-50 mb-4 animate-fade-in" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              PRANAV S SHETTY
            </h1>
            
            <p className="text-sm sm:text-xl md:text-2xl font-medium text-amber-400 mb-6 tracking-wide uppercase flex flex-wrap justify-center gap-2">
              <span>Computer Science Engineer</span>
              <span className="text-zinc-500 hidden sm:inline">|</span>
              <span>Deep Learning</span>
              <span className="text-zinc-500 hidden sm:inline">|</span>
              <span>Cybersecurity</span>
            </p>
            
            <p className="text-zinc-200 max-w-2xl text-sm md:text-lg mb-8 leading-relaxed">
              Computer Science graduate with internship experience in web development, application security analysis, and vulnerability assessment.
              Familiar with application and API security testing, with hands-on exposure to Burp Suite, Wireshark, and Nmap. Proficient in Python,
              JavaScript, SQL, and Linux, with additional experience developing deep learning models and AI applications. IEEE research publications in
              generative modelling and machine translation.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <a href="https://github.com/PranavSShetty" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3 bg-zinc-900 text-zinc-200 rounded-full hover:bg-amber-500/15 hover:text-amber-300 transition-all border border-white/15 hover:border-amber-400/60 pointer-events-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="https://linkedin.com/in/pranav-s-shetty-b69308260" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 bg-zinc-900 text-zinc-200 rounded-full hover:bg-amber-500/15 hover:text-amber-300 transition-all border border-white/15 hover:border-amber-400/60 pointer-events-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <button 
                onClick={() => handleNavClick(8)} 
                aria-label="Contact"
                className="p-3 bg-zinc-900 text-zinc-200 rounded-full hover:bg-amber-500/15 hover:text-amber-300 transition-all border border-white/15 hover:border-amber-400/60 pointer-events-auto cursor-pointer"
              >
                <Mail size={24} />
              </button>
              <a href="/Pranav_s_Shetty_resume.pdf" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-zinc-950 rounded-full font-semibold hover:bg-amber-400 transition-all border border-amber-400 pointer-events-auto">
                <FileText size={20} />
                <span>View Resume</span>
              </a>
            </div>
          </div>
          
          <div className="mt-6 animate-bounce opacity-80 z-10">
            <span className="text-xs uppercase tracking-widest block mb-2 text-center text-zinc-300">Scroll to Explore</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-zinc-300 to-transparent mx-auto"></div>
          </div>
        </section>
        
        {/* SECTION A: Transformer Lab */}
        <section 
          id="transformer" 
          className={`h-screen flex items-center justify-start pt-20 md:pt-24 px-6 md:px-24 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 1 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-xl backdrop-blur-xl bg-[#0c0d10]/90 p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all pointer-events-auto">
            <div className="flex items-center gap-3 mb-4 md:mb-6 text-amber-400">
              <Cpu size={28} />
              <span className="font-mono tracking-wider uppercase text-xs md:text-sm font-medium">Research &bull; AIDE 2026</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Transformer Lab
            </h2>
            <h3 className="text-lg md:text-xl text-zinc-200 mb-4 font-medium">Tulu-to-English Machine Translation</h3>
            <p className="text-zinc-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              Architected a custom NLP pipeline utilizing state-of-the-art Transformer self-attention mechanisms to translate the low-resource Tulu language. 
              Trained on a curated corpus of 9,464 sentence pairs with sinusoidal positional encoding, achieving a 10-fold reduction in training computational power compared to LSTM/GRU.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-zinc-900 text-amber-300 text-xs font-mono rounded-md border border-white/15">PyTorch</span>
              <span className="px-3 py-1 bg-zinc-900 text-amber-300 text-xs font-mono rounded-md border border-white/15">Transformers</span>
              <span className="px-3 py-1 bg-zinc-900 text-amber-300 text-xs font-mono rounded-md border border-white/15">NLP</span>
            </div>
            <a href="https://github.com/PranavSShetty/TulutoEnglishCodepart" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/15 text-amber-300 rounded-lg font-mono text-xs tracking-wider hover:bg-amber-500/25 transition-all border border-amber-400/40">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              View on GitHub
            </a>
          </div>
        </section>
 
        {/* SECTION B: Adversarial Vault */}
        <section 
          id="adversarial" 
          className={`h-screen flex items-center justify-end pt-20 md:pt-24 px-6 md:px-24 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-xl backdrop-blur-xl bg-[#0c0d10]/90 p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all text-left md:text-right pointer-events-auto w-full md:w-auto">
            <div className="flex items-center md:justify-end gap-3 mb-4 md:mb-6 text-rose-400">
              <span className="font-mono tracking-wider uppercase text-xs md:text-sm font-medium">IEEE ICAIC 2026</span>
              <ShieldAlert size={28} className="hidden md:block" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Adversarial Vault
            </h2>
            <h3 className="text-lg md:text-xl text-zinc-200 mb-4 font-medium">FiLM-Enhanced WGAN Password Gen</h3>
            <p className="text-zinc-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              Developed a cutting-edge Conditional Wasserstein GAN augmented with Feature-wise Linear Modulation (FiLM) for synthetic password generation. 
              Achieved superior length control and structural consistency compared to standard baselines like PassGAN.
            </p>
            <div className="flex flex-wrap gap-2 md:justify-end mb-6">
              <span className="px-3 py-1 bg-zinc-900 text-rose-300 text-xs font-mono rounded-md border border-white/15">TensorFlow</span>
              <span className="px-3 py-1 bg-zinc-900 text-rose-300 text-xs font-mono rounded-md border border-white/15">WGAN-GP</span>
              <span className="px-3 py-1 bg-zinc-900 text-rose-300 text-xs font-mono rounded-md border border-white/15">Cryptography</span>
            </div>
            <div className="flex md:justify-end">
              <a href="https://github.com/PranavSShetty/film-wgan-password-generation" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/15 text-rose-300 rounded-lg font-mono text-xs tracking-wider hover:bg-rose-500/25 transition-all border border-rose-400/40">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                View on GitHub
              </a>
            </div>
          </div>
        </section>
 
        {/* SECTION C: Molecular Cluster */}
        <section 
          id="molecular" 
          className={`h-screen flex items-center justify-start pt-20 md:pt-24 px-6 md:px-24 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 3 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-xl backdrop-blur-xl bg-[#0c0d10]/90 p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all pointer-events-auto">
            <div className="flex items-center gap-3 mb-4 md:mb-6 text-emerald-400">
              <Network size={28} />
              <span className="font-mono tracking-wider uppercase text-xs md:text-sm font-medium">Research</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Molecular Cluster
            </h2>
            <h3 className="text-lg md:text-xl text-zinc-200 mb-4 font-medium">LogP Drug Lead Optimization</h3>
            <p className="text-zinc-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              Engineered predictive models integrating Graph Neural Networks (GNN) and Random Forests to optimize the lipophilicity (LogP) of pharmaceutical drug leads.
              Benchmarked on 1,177 compounds from PubChem, identifying that the Random Forest algorithm (R²=0.84) outperformed the GNN approach.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-zinc-900 text-emerald-300 text-xs font-mono rounded-md border border-white/15">GNN</span>
              <span className="px-3 py-1 bg-zinc-900 text-emerald-300 text-xs font-mono rounded-md border border-white/15">Scikit-Learn</span>
              <span className="px-3 py-1 bg-zinc-900 text-emerald-300 text-xs font-mono rounded-md border border-white/15">Bioinformatics</span>
            </div>
          </div>
        </section>
 
        {/* SECTION D: Medical Node */}
        <section 
          id="medical" 
          className={`h-screen flex items-center justify-end pt-20 md:pt-24 px-6 md:px-24 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 4 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-xl backdrop-blur-xl bg-[#0c0d10]/90 p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all text-left md:text-right pointer-events-auto w-full md:w-auto">
            <div className="flex items-center md:justify-end gap-3 mb-4 md:mb-6 text-pink-400">
              <span className="font-mono tracking-wider uppercase text-xs md:text-sm font-medium">Active Project</span>
              <Activity size={28} className="hidden md:block" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              The Medical Node
            </h2>
            <h3 className="text-lg md:text-xl text-zinc-200 mb-4 font-medium">AI Agents for Cardiac Complications</h3>
            <p className="text-zinc-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              A theoretical framework utilizing Autonomous AI Agents based on the ReAct paradigm to enable early detection of beta-blocker-induced cardiotoxicity.
              The conceptual architecture employs LLMs with Chain-of-Thought reasoning to transition clinical monitoring from passive alarms to active decision support.
            </p>
            <div className="flex flex-wrap gap-2 md:justify-end mb-6">
              <span className="px-3 py-1 bg-zinc-900 text-pink-300 text-xs font-mono rounded-md border border-white/15">LLMs</span>
              <span className="px-3 py-1 bg-zinc-900 text-pink-300 text-xs font-mono rounded-md border border-white/15">AI Agents</span>
              <span className="px-3 py-1 bg-zinc-900 text-pink-300 text-xs font-mono rounded-md border border-white/15">Healthcare</span>
            </div>
          </div>
        </section>
 
        {/* SECTION E: Command Center */}
        <section 
          id="command" 
          className={`h-screen flex items-center justify-start pt-20 md:pt-24 px-6 md:px-24 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 5 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-xl backdrop-blur-xl bg-[#0c0d10]/90 p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all pointer-events-auto">
            <div className="flex items-center gap-3 mb-4 md:mb-6 text-violet-400">
              <Terminal size={28} />
              <span className="font-mono tracking-wider uppercase text-xs md:text-sm font-medium">Engineering &bull; Torsecure Cyber</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Command Center
            </h2>
            <h3 className="text-lg md:text-xl text-zinc-200 mb-4 font-medium">Web & Cybersecurity Intern (Jan 2026 – May 2026)</h3>
            <p className="text-zinc-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              Conducted vulnerability assessments and security analysis for active infrastructure. 
              Also architected a Full-stack College Stationary Management System featuring secure RBAC, dynamic JSP content rendering, and real-time MySQL inventory tracking.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-zinc-900 text-violet-300 text-xs font-mono rounded-md border border-white/15">Java</span>
              <span className="px-3 py-1 bg-zinc-900 text-violet-300 text-xs font-mono rounded-md border border-white/15">MySQL</span>
              <span className="px-3 py-1 bg-zinc-900 text-violet-300 text-xs font-mono rounded-md border border-white/15">Security Analysis</span>
            </div>
            <a href="https://github.com/PranavSShetty/College-Stationary-Management" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/15 text-violet-300 rounded-lg font-mono text-xs tracking-wider hover:bg-violet-500/25 transition-all border border-violet-400/40">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              View on GitHub
            </a>
          </div>
        </section>
 
        {/* SECTION F: Forensics Lab (Onyx Forensics) */}
        <section 
          id="forensics" 
          className={`h-screen flex items-center justify-end pt-20 md:pt-24 px-6 md:px-24 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 6 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-xl backdrop-blur-xl bg-[#0c0d10]/90 p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all text-left md:text-right pointer-events-auto w-full md:w-auto">
            <div className="flex items-center md:justify-end gap-3 mb-4 md:mb-6 text-orange-400">
              <span className="font-mono tracking-wider uppercase text-xs md:text-sm font-medium">Open Source &bull; Deployed</span>
              <ShieldAlert size={28} className="hidden md:block" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Forensics Lab
            </h2>
            <h3 className="text-lg md:text-xl text-zinc-200 mb-4 font-medium">Onyx Forensics Platform</h3>
            <p className="text-zinc-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              A comprehensive digital forensics investigation platform built with TypeScript. 
              Features advanced evidence analysis tools, forensic workflow management, 
              real-time threat intelligence dashboards, and automated incident response pipelines.
            </p>
            <div className="flex flex-wrap gap-2 md:justify-end mb-6">
              <span className="px-3 py-1 bg-zinc-900 text-orange-300 text-xs font-mono rounded-md border border-white/15">TypeScript</span>
              <span className="px-3 py-1 bg-zinc-900 text-orange-300 text-xs font-mono rounded-md border border-white/15">Next.js</span>
              <span className="px-3 py-1 bg-zinc-900 text-orange-300 text-xs font-mono rounded-md border border-white/15">Digital Forensics</span>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href="https://github.com/PranavSShetty/onyxforensics" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/15 text-orange-300 rounded-lg font-mono text-xs tracking-wider hover:bg-orange-500/25 transition-all border border-orange-400/40">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                View on GitHub
              </a>
              <a href="https://onyxforensics.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/15 text-orange-300 rounded-lg font-mono text-xs tracking-wider hover:bg-orange-500/25 transition-all border border-orange-400/40">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Live Demo
              </a>
            </div>
          </div>
        </section>
 
        {/* SECTION G: Tech Stack (Interactive balls in background) */}
        <section 
          id="techstack" 
          className={`h-screen flex flex-col items-center justify-start pt-32 px-6 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 7 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="text-center mb-10 z-10 bg-[#0c0d10]/85 backdrop-blur-xl px-8 py-5 rounded-2xl border border-white/15 shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-3 tracking-tight text-zinc-50" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              MY TECH STACK
            </h2>
            <p className="text-zinc-300 max-w-md mx-auto">Interact with the physics cluster. Hover to scatter.</p>
          </div>
        </section>
 
        {/* SECTION H: Contact Page (Cinematic Cybernetic Dashboard & Terminal) */}
        <section 
          id="contact" 
          className={`h-[100vh] flex items-center justify-center pt-24 pb-8 px-4 md:px-6 pointer-events-none transition-all duration-1000 ease-out transform ${
            activeSection === 8 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95 pointer-events-none"
          }`}
        >
          <div data-lenis-prevent className="w-full max-w-4xl backdrop-blur-xl bg-[#0c0d10]/92 p-6 md:p-10 rounded-2xl border border-white/15 shadow-2xl transition-all duration-500 pointer-events-auto relative overflow-y-auto max-h-[calc(100vh-120px)] scrollbar-none">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
              
              {/* Left Column: Heading & Direct Contact */}
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-mono text-amber-300 uppercase tracking-widest mb-2 inline-block">
                    Contact
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-zinc-50 tracking-tight mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                    Get in Touch
                  </h2>
                  <p className="text-zinc-300 leading-relaxed text-sm md:text-base">
                    Open to Software Engineering, Web Development, and Application Security roles. Feel free to reach out directly.
                  </p>
                </div>

                <div className="space-y-3">
                  <a 
                    href="mailto:pranavsshetty15@gmail.com" 
                    className="flex items-center gap-4 group p-3.5 rounded-xl bg-zinc-900/80 border border-white/15 hover:border-amber-400/50 hover:bg-zinc-900 transition-all duration-200"
                  >
                    <div className="w-10 h-10 bg-zinc-800 text-zinc-200 rounded-lg flex items-center justify-center border border-white/15 group-hover:border-amber-400/40 group-hover:text-amber-300 transition-all shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Email</p>
                      <p className="font-mono text-xs md:text-sm text-zinc-100 group-hover:text-white truncate">pranavsshetty15@gmail.com</p>
                    </div>
                  </a>
                  
                  <a 
                    href="https://linkedin.com/in/pranav-s-shetty-b69308260" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-4 group p-3.5 rounded-xl bg-zinc-900/80 border border-white/15 hover:border-amber-400/50 hover:bg-zinc-900 transition-all duration-200"
                  >
                    <div className="w-10 h-10 bg-zinc-800 text-zinc-200 rounded-lg flex items-center justify-center border border-white/15 group-hover:border-amber-400/40 group-hover:text-amber-300 transition-all shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">LinkedIn</p>
                      <p className="font-mono text-xs md:text-sm text-zinc-100 group-hover:text-white truncate">in/pranav-s-shetty</p>
                    </div>
                  </a>
                </div>
              </div>
              
              {/* Right Column: Minimalist Profile Snapshot */}
              <div className="bg-zinc-900/70 border border-white/15 p-6 rounded-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider">Quick Overview</span>
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />
                    Available
                  </span>
                </div>

                <dl className="space-y-3.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-400">Education</dt>
                    <dd className="text-zinc-100 font-medium text-right">B.E. CSE (2022 – 2026)</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-400">Focus</dt>
                    <dd className="text-zinc-100 font-medium text-right">Cybersecurity &amp; AI</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-400">Publications</dt>
                    <dd className="text-zinc-100 font-medium text-right">IEEE ICAIC &amp; AIDE 2026</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <a
                    href="/Pranav_s_Shetty_resume.pdf"
                    target="_blank"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 text-zinc-950 rounded-xl font-semibold text-sm hover:bg-amber-400 transition-colors"
                  >
                    <FileText size={16} />
                    <span>View Full Resume</span>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Footer */}
            <footer className="mt-8 pt-6 border-t border-white/15 flex flex-col gap-5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-100" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                    Pranav S Shetty
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Computer Science Graduate &bull; Cybersecurity &amp; AI
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <a
                    href="https://github.com/PranavSShetty"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/15 text-xs font-mono text-zinc-200 hover:text-amber-300 hover:border-amber-400/50 transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/pranav-s-shetty-b69308260"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/15 text-xs font-mono text-zinc-200 hover:text-amber-300 hover:border-amber-400/50 transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="mailto:pranavsshetty15@gmail.com"
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/15 text-xs font-mono text-zinc-200 hover:text-amber-300 hover:border-amber-400/50 transition-colors"
                  >
                    Email
                  </a>
                  <a
                    href="/Pranav_s_Shetty_resume.pdf"
                    target="_blank"
                    className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-xs font-mono text-amber-300 hover:bg-amber-500/25 transition-colors"
                  >
                    Resume
                  </a>
                  <button
                    onClick={() => handleNavClick(0)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800/80 border border-white/15 text-xs font-mono text-zinc-200 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                  >
                    Top &uarr;
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-zinc-400">
                <p className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />
                  <span>Available for Software Engineering &amp; Application Security roles</span>
                </p>
                <p>© 2026 Pranav S Shetty</p>
              </div>
            </footer>
          </div>
        </section>
 
      </div>
    </main>
  );
}
