"use client";

import { useEffect } from "react";

export default function HeroSection() {
  useEffect(() => {
    const items = document.querySelectorAll(".hero-reveal");
    items.forEach((el, i) => {
      setTimeout(() => {
        (el as HTMLElement).style.opacity = "1";
        (el as HTMLElement).style.transform = "translateY(0)";
      }, 200 + i * 150);
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
      style={{ background: "#000000" }}
    >
      <div className="fixed inset-0 z-10 pointer-events-none" />

      <div
        className="absolute top-0 left-0 w-full"
        style={{
          backgroundImage: `radial-gradient(ellipse 80% 60% at 50% 0%, rgba(60,60,80,0.5) 0%, transparent 70%)`,
          height: "100vh",
          zIndex: 1,
        }}
      />

      <div
        className="relative z-20 flex flex-col items-center justify-start text-center h-screen"
        style={{
          paddingTop: "clamp(80px, 15vw, 160px)",
          paddingLeft: 16,
          paddingRight: 16,
        }}
      >
        <div
          className="hero-reveal relative space-y-2 md:space-y-3"
          style={{
            maxWidth: "56rem",
            opacity: 0,
            transform: "translateY(20px)",
            transition:
              "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <h1
            className="font-bold leading-tight"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 3.75rem)",
              color: "white",
              textShadow: "none",
            }}
          >
            Building systems that scale
          </h1>
          <div className="flex flex-wrap justify-center items-center pb-3">
            <h1
              className="font-bold leading-tight inline-block"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 3.75rem)",
                color: "white",
              }}
            >
              engineering products that last
            </h1>
            <h1
              className="inline-block ml-2 md:ml-3"
              style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontStyle: "italic",
                fontWeight: 500,
                lineHeight: 1.25,
                padding: "0 0 4px 0",
                fontSize: "clamp(2.5rem, 6vw, 3.75rem)",
                background:
                  "linear-gradient(to bottom, #71717a, #e4e4e7, #fafafa)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                letterSpacing: "0.02em",
              }}
            >
              real impact
            </h1>
          </div>
        </div>

        <div
          className="hero-reveal flex items-center justify-center"
          style={{
            marginTop: 24,
            opacity: 0,
            transform: "translateY(20px)",
            transition:
              "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <p
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.375rem)",
              fontFamily: "'Outfit', sans-serif",
              background:
                "linear-gradient(to bottom, #ffffff, rgba(255,255,255,0.6), #a3a3a3)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block",
              fontWeight: 300,
              letterSpacing: "0.01em",
              paddingLeft: 16,
              paddingRight: 16,
            }}
          >
            Hello, I&apos;m{" "}
            <span style={{ fontWeight: 600 }}>Pradeep Reddy</span>, A
            <span style={{ fontWeight: 600 }}> Full-Stack Developer</span> and
            <span style={{ fontWeight: 600 }}> Software Engineer</span>.
          </p>
        </div>

        <div
          className="hero-reveal flex flex-col sm:flex-row items-center justify-center gap-6"
          style={{
            marginTop: 32,
            opacity: 0,
            transform: "translateY(20px)",
            transition:
              "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative inline-flex cursor-pointer items-center justify-between overflow-hidden"
            style={{
              borderRadius: 9999,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.1)",
              padding: "2px 2px 2px 6px",
              fontSize: "0.875rem",
              fontWeight: 500,
              opacity: 0.85,
              backdropFilter: "blur(4px)",
              transition: "background 0.3s",
              fontFamily: "'Outfit', sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(255,255,255,0.1)";
            }}
          >
            <span
              className="z-10 px-2.5 text-white transition-colors duration-300"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Let&apos;s Connect
            </span>
            <span
              className="z-10 flex items-center justify-center overflow-hidden rounded-full bg-white p-1.5 md:p-2"
              style={{ transition: "background 0.3s" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "black" }}
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      <div
        className="absolute bottom-6 sm:bottom-10 left-1/2 z-20"
        style={{
          transform: "translateX(-50%)",
          animation: "bounce 2s infinite",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 5V19M12 19L5 12M12 19L19 12"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
