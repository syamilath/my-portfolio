"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import dynamic from 'next/dynamic';
import { Github, Linkedin, Mail } from "lucide-react";
import scrollToSection from "@/lib/scrollTo";

// Load LightRays only on the client to avoid SSR/client DOM mismatches
const LightRays = dynamic(() => import('./LightRays'), { ssr: false });

const Hero = ({ setActiveSection }) => {
  const containerRef = useRef(null);

  const handleNavClick = (item) => {
    const sectionId = item.toLowerCase().replace(" ", "-");
    setActiveSection(sectionId);
    scrollToSection(sectionId, { onComplete: () => setActiveSection(sectionId) });
  };

  useEffect(() => {
    const container = containerRef.current;

    // Ambil semua elemen teks di dalam container (h1 dan h2)
    const texts = container.querySelectorAll(".animate-text");

    // Pecah setiap teks menjadi <span> per kata
    texts.forEach((textEl) => {
      const words = textEl.innerText.split(" ");
      textEl.innerHTML = words
        .map(
          (word) => `<span class="inline-block opacity-0 translate-y-6">${word}</span>`
        )
        .join(" ");
    });

    // Ambil semua span dari kedua teks
    const spans = container.querySelectorAll("span");

    // Animasi GSAP per kata
    gsap.to(spans, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.3, // jarak waktu antar kata
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center px-4 pt-20 overflow-hidden bg-black" style={{ perspective: "1000px" }}>
      {/* === BACKGROUND EFFECT === */}
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1.5}
          lightSpread={2}
          rayLength={1}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays w-full h-full"
        />
      </div>

      {/* === MAIN CONTENT === */}
      <div
        ref={containerRef}
        className="relative z-10 container mx-auto text-center"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {/* JUDUL */}
          <h1 className="animate-text text-5xl md:text-7xl font-bold text-[#C3874C] mb-1">
            <span className="text-[#C3874C]">Syamil Athalla Rahman</span>
          </h1>

          {/* SUB JUDUL */}
          <h2 className="animate-text text-3xl md:text-6xl font-bold text-white mb-10">
            a Cyber Enthusiast and Programmer
          </h2>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-4">
            <button
              type="button"
              onClick={() => handleNavClick("Projects")}
              className="w-full sm:w-auto bg-[#C3874C] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-base sm:text-lg font-medium hover:bg-[#B27642] active:scale-[0.98] transition-[background-color,transform] duration-150"
            >
              View Projects
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("About")}
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-[#C3874C] px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-base sm:text-lg font-medium border border-white/20 hover:bg-white/15 hover:border-[#C3874C]/50 active:scale-[0.98] transition-[background-color,border-color,transform] duration-150"
            >
              Get Started
            </button>
          </div>

          {/* DESKRIPSI */}
          <div className="mt-12">
            <p className="text-zinc-300 text-lg mb-6">
              Passionate about cybersecurity and software development
            </p>
            <div className="flex justify-center items-center gap-6">
              <a
                href="https://github.com/syamilath"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-white/60 hover:text-[#C3874C] transition-colors"
              >
                <Github className="w-5 h-5" strokeWidth={1.75} />
              </a>
              <a
                href="https://www.linkedin.com/in/syamil-athalla-rahman-0962162b8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/60 hover:text-[#C3874C] transition-colors"
              >
                <Linkedin className="w-5 h-5" strokeWidth={1.75} />
              </a>
              <a
                href="mailto:syamilathalla@gmail.com"
                aria-label="Email"
                className="text-white/60 hover:text-[#C3874C] transition-colors"
              >
                <Mail className="w-5 h-5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
