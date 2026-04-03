"use client";

import AppLogo from "@/src/components/ui/AppLogo";
import { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTextVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-20 flex w-full justify-center overflow-x-hidden"
      style={{
        background: "url() center/cover",
        backgroundImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.65)), radial-gradient(ellipse 80% 60% at 50% 50%, rgba(40,40,60,0.8), transparent)",
        padding: "80px 16px",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10"
        style={{
          background: "linear-gradient(to bottom, transparent, black)",
          opacity: 1,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10"
        style={{
          background: "linear-gradient(to bottom, black, transparent)",
          opacity: 1,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-5"
        style={{ background: "black", opacity: 0.65 }}
      />

      <div className="relative z-30 mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-y-2 py-10 text-center">
        <div
          style={{
            position: "absolute",
            top: "10%",
            right: "10%",
            zIndex: 50,
            cursor: "grab",
            overflow: "hidden",
            borderRadius: "50%",
          }}
        >
          <div
            style={{
              position: "relative",
              borderRadius: "50%",
              background: "#b91c1c",
              padding: 6,
              lineHeight: 1,
              fontWeight: 500,
              animation: "spinSlow 8s linear infinite",
            }}
          >
            <div
              style={{
                position: "relative",
                width: 95,
                height: 95,
                borderRadius: "50%",
                background: "black",
                padding: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 80,
                  height: 80,
                  transform: "translate(-50%, -50%)",
                  borderRadius: "50%",
                }}
              >
                <svg
                  viewBox="0 0 100 100"
                  overflow="visible"
                  fill="black"
                  style={{
                    width: "100%",
                    height: "100%",
                    position: "absolute",
                    inset: 0,
                  }}
                >
                  <path
                    id="curve-contact"
                    d="M 0 50 L 0 50 A 1 1 0 0 1 100 50 L 100 50 L 100 50 A 1 1 0 0 1 0 50 L 0 50"
                    strokeWidth="none"
                    fill="transparent"
                  />
                  <text>
                    <textPath
                      href="#curve-contact"
                      startOffset="0"
                      dominantBaseline="hanging"
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        wordSpacing: 5,
                        letterSpacing: 2.1,
                        fill: "rgba(242,242,242,0.9)",
                      }}
                    >
                      OPEN TO WORK · OPEN TO WORK ·
                    </textPath>
                  </text>
                </svg>
              </div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 40,
                  height: 40,
                  transform: "translate(-50%, -50%) rotate(45deg)",
                  fill: "white",
                  opacity: 0.8,
                }}
              >
                <path d="M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="relative mb-8">
          <div
            style={{
              width: 128,
              height: 128,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.3)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AppLogo size={100} />
          </div>
        </div>

        <span
          className="mt-4"
          style={{
            fontSize: "clamp(1.5rem, 5vw, 3.125rem)",
            fontWeight: 300,
            letterSpacing: "0.02em",
            color: "white",
          }}
        >
          <div className="hidden md:block">
            <h3
              style={{
                whiteSpace: "nowrap",
                transform: textVisible ? "translateX(0)" : "translateX(-100%)",
                opacity: textVisible ? 1 : 0,
                transition: "transform 1s ease-out, opacity 1s ease-out",
              }}
            >
              <span
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}
              >
                FROM CONCEPT TO
              </span>{" "}
              <span
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
              >
                CREATION
              </span>
            </h3>
            <h3
              style={{
                marginTop: 12,
                whiteSpace: "nowrap",
                transform: textVisible ? "translateX(0)" : "translateX(100%)",
                opacity: textVisible ? 1 : 0,
                transition:
                  "transform 1s ease-out 0.2s, opacity 1s ease-out 0.2s",
              }}
            >
              <span
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}
              >
                LET&apos;s MAKE IT
              </span>{" "}
              <span
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
              >
                HAPPEN!
              </span>
            </h3>
          </div>
          <div className="block md:hidden">
            <h3 style={{ fontFamily: "'Outfit', sans-serif" }}>
              <span style={{ fontWeight: 300 }}>FROM CONCEPT TO</span>{" "}
              <span style={{ fontWeight: 700 }}>CREATION</span>
            </h3>
            <h3 style={{ marginTop: 12, fontFamily: "'Outfit', sans-serif" }}>
              <span style={{ fontWeight: 300 }}>LET&apos;s MAKE IT</span>{" "}
              <span style={{ fontWeight: 700 }}>HAPPEN!</span>
            </h3>
          </div>
        </span>

        <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row">
          <a
            href="mailto:pr875136@gmail.com"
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
              textDecoration: "none",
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
              Get in touch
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
          </a>
        </div>

        <p
          style={{
            letterSpacing: "0.05em",
            fontSize: "clamp(1rem, 2vw, 1.5rem)",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            color: "white",
            marginTop: 16,
          }}
        >
          I&apos;m available for full-time roles &amp; freelance projects.
        </p>
        <p
          style={{
            marginTop: 8,
            fontSize: "clamp(0.875rem, 1.5vw, 1.25rem)",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 300,
            letterSpacing: "0.02em",
            color: "rgba(255,255,255,0.75)",
            textAlign: "center",
          }}
        >
          I thrive on crafting dynamic web applications, and
          <br />
          delivering seamless user experiences.
        </p>
      </div>
    </section>
  );
}
