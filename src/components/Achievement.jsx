"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  // 1. Sertifikat Juara Lomba
  {
    id: 1,
    title: "Juara 1 Cyber Security — ITECHNO CUP 2025",
    date: "Oct 2025",
    image: "/certificate/IMG_0381.webp",
    description: "1st Winner Cyber Security SMA/K Category, PNJ",
  },
  {
    id: 2,
    title: "Juara 1 CTF — Astro Competition 7.0",
    date: "Dec 2025",
    image: "/certificate/3.webp",
    description: "1st Winner Capture The Flag, BEM STT-NF",
  },
  {
    id: 3,
    title: "2nd Winner Cybersecurity — NETCOMP 4.0",
    date: "Feb 2026",
    image: "/certificate/syamil.webp",
    description: "National Networking Competition, Universitas Gadjah Mada",
  },
  {
    id: 4,
    title: "Juara 3 Lomba CTF — OSCAR 3.0",
    date: "2025",
    image: "/certificate/oscar.webp",
    description: "3rd Winner Capture The Flag, STT Terpadu Nurul Fikri",
  },
  {
    id: 5,
    title: "Juara 3 CTF — CyberWave 1.0",
    date: "Jan 2026",
    image: "/certificate/7.webp",
    description: "3rd Winner Capture The Flag, JKT-CODERS",
  },

  // 2. Sertifikat Kompetisi Lomba
  {
    id: 6,
    title: "National Hacking Competition — Cyber Jawara 2024",
    date: "Feb 2025",
    image: "/certificate/cyber_jawara.webp",
    description: "Finalist & Participant, CSIRT.ID · idNSA · idCARE UI",
  },
  {
    id: 7,
    title: "Capture The Flag — Techtonic Expo Vol.2",
    date: "2024",
    image: "/certificate/Syamil Athalla Rahman.webp",
    description: "CTF Competition Participant, Prodi TI & HMTI",
  },

  // 3. Sertifikat Pelatihan, Sertifikasi & Course
  {
    id: 8,
    title: "Cyber Security Officer — Telkom DigiUp 2025",
    date: "Dec 2025",
    image: "/certificate/digiup.webp",
    description: "Certified Grade, Telkom Indonesia",
  },
  {
    id: 9,
    title: "Google Cybersecurity Professional Certificate",
    date: "Nov 2026",
    image: "/certificate/Coursera DJDX2DAXE8XN_page-0001.webp",
    description: "Coursera · 9-Course Professional Certificate",
  },
  {
    id: 10,
    title: "Google AI Essentials Specialization",
    date: "Oct 2026",
    image: "/certificate/Coursera EARYLNYKM7MR_page-0001.webp",
    description: "Coursera · 5-Course Specialization",
  },
  {
    id: 11,
    title: "Final Courses & Certificate Cybersecurity",
    date: "Nov 2026",
    image:
      "/certificate/Sertifikat_SYAMIL ATHALLA RAHMAN_Final Courses and Certificate Cybersecurity - DEX - Google - Nasional_page-0001.webp",
    description: "Digital Talent Scholarship (Komdigi · Google)",
  },
  {
    id: 12,
    title: "Intermediate Cybersecurity + AI Essentials",
    date: "Oct 2026",
    image:
      "/certificate/Sertifikat_SYAMIL ATHALLA RAHMAN_Intermediate Cybersecurity and AI Essentials - DEX - Google - Nasional_page-0001.webp",
    description: "Digital Talent Scholarship (Komdigi · Google)",
  },
  {
    id: 13,
    title: "Basic Cyber Security",
    date: "Nov 2024",
    image:
      "/certificate/Sertifikat_SYAMIL ATHALLA RAHMAN_Basic Cyber Security untuk Siswa SMA_Sederajat_page-0001.webp",
    description: "Thematic Academy Digital Talent Scholarship (Kominfo)",
  },
  {
    id: 14,
    title: "Red Hat System Administration I (RH124)",
    date: "Dec 2024",
    image: "/certificate/Certificate of Attendance (RH124-9.3)_page-0001.webp",
    description: "Red Hat Academy · Certificate of Attendance",
  },
  {
    id: 15,
    title: "Python Programming with Red Hat (AD141)",
    date: "Jul 2025",
    image: "/certificate/1751943963903_page-0001.webp",
    description: "Red Hat Academy · 32 Credit Hours",
  },
  {
    id: 16,
    title: "Program Kelas Industri SES PLUS",
    date: "Aug 2025",
    image: "/certificate/Sertifikat - Syamil Athalla Rahman 2_page-0001 (1).webp",
    description: "PT. ITHO INDOSTOCK & SMKN 1 Cibinong",
  },
  {
    id: 17,
    title: "The Complete Public Speaking Course",
    date: "Nov 2025",
    image: "/certificate/udemy.webp",
    description: "Udemy · Certificate of Completion",
  },
];

const Achievement = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    if (mq.matches || !sectionRef.current || !trackRef.current) return;

    const section = sectionRef.current;
    const track = trackRef.current;

    const getScrollDistance = () =>
      Math.max(0, track.scrollWidth - window.innerWidth);

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  // Lock page scroll (including GSAP ScrollSmoother) and handle keyboard nav while lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const smoother = window.__gsap_smoother;
    if (smoother && typeof smoother.paused === "function") {
      smoother.paused(true);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % certificates.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + certificates.length) % certificates.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (smoother && typeof smoother.paused === "function") {
        smoother.paused(false);
      }
    };
  }, [selectedIndex]);

  const selectedCert =
    selectedIndex !== null ? certificates[selectedIndex] : null;

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + certificates.length) % certificates.length
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % certificates.length
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-black flex flex-col justify-between"
    >
      {/* Header */}
      <div className="text-center pt-24 pb-4 px-4">
        <h2
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Achievements &amp; Certifications
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="220"
          className="text-[#C3874C] text-lg md:text-xl"
        >
          Milestones in My Journey
        </p>
      </div>

      {/* Horizontal Track */}
      <div
        className={`flex-1 flex items-center w-full pb-10 ${
          reducedMotion
            ? "overflow-x-auto snap-x snap-mandatory"
            : "overflow-hidden"
        }`}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-6 md:gap-8 px-4 sm:px-8 lg:px-16 will-change-transform"
        >
          {certificates.map((cert, index) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Preview ${cert.title}`}
              className={`shrink-0 w-[84vw] sm:w-[58vw] md:w-[44vw] lg:w-[34vw] max-w-[480px] aspect-[7/5] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3874C] ${
                reducedMotion ? "snap-center" : ""
              }`}
            >
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Preview (rendered via Portal outside ScrollSmoother) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedIndex(null)}
                className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close preview"
                  className="fixed top-5 right-5 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white active:scale-95 transition-all"
                >
                  <X className="w-6 h-6" strokeWidth={1.75} />
                </button>

                {/* Prev Button */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous certificate"
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" strokeWidth={1.75} />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next certificate"
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white active:scale-95 transition-all"
                >
                  <ChevronRight className="w-6 h-6" strokeWidth={1.75} />
                </button>

                {/* Full-size Certificate Image */}
                <motion.div
                  key={selectedCert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex flex-col items-center max-w-[92vw] sm:max-w-[85vw]"
                >
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="max-h-[78vh] w-auto max-w-full object-contain shadow-2xl"
                  />

                  <div className="mt-4 text-center px-4">
                    <p className="text-sm sm:text-base font-semibold text-white">
                      {selectedCert.title}
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                      {selectedCert.description} ·{" "}
                      <span className="font-mono text-[#C3874C]">
                        {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                        {String(certificates.length).padStart(2, "0")}
                      </span>
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Achievement;
