"use client";

import { useEffect, useRef } from "react";

import { SiReact, SiFigma } from "react-icons/si";

import { CgGames } from "react-icons/cg";

import { RiMacbookLine } from "react-icons/ri";

function ToolsCard() {
  const tools = [
    { name: "Figma", color: "#ff6666", icon: SiFigma },
    { name: "VS Code", color: "#ffffff", icon: RiMacbookLine },
    { name: "React", color: "#61DAFB", icon: SiReact },
    { name: "Games", color: "#007ACC", icon: CgGames },
    { name: "AWS", color: "#FF9900", icon: "☁" },
  ];
  return (
    <div className="size-full">
      <div
        className="absolute inset-y-0 left-0 z-20 w-1/5"
        style={{
          background: "linear-gradient(to right, rgba(0,0,0,0.8), transparent)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0 z-20 w-1/5"
        style={{
          background: "linear-gradient(to left, rgba(0,0,0,0.8), transparent)",
        }}
      />
      <div className="mt-10 flex items-center justify-center gap-3 transition-all duration-500 ease-in-out md:mt-12">
        {tools.map((tool, i) => {
          const Icon = tool.icon;

          return (
            <div key={tool.name} className="group inline-block text-center">
              <div
                className="rounded-[20px] border-2 p-2 transition-all duration-500"
                style={{
                  width: i === 2 ? 110 : 90,
                  height: i === 2 ? 110 : 90,
                  borderColor: "rgba(255,255,255,0.1)",
                  transitionDelay: `${Math.abs(i - 2) * 100}ms`,
                }}
              >
                <div
                  className="grid h-full place-items-center rounded-xl border-2"
                  style={{
                    background: "#1A1B1E",
                    borderColor: "rgba(90,95,102,0.12)",
                    boxShadow: "0px 2px 1.5px 0px rgba(165,174,184,0.32) inset",
                  }}
                >
                  <span
                    style={{ fontSize: i === 2 ? 32 : 24, color: tool.color }}
                  >
                    {typeof tool.icon === "string" ? (
                      tool.icon
                    ) : (
                      <Icon style={{ color: tool.color }} />
                    )}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GuestbookCard() {
  return (
    <div className="size-full relative">
      <div
        className="absolute bottom-0 h-full w-full"
        style={{
          background: "radial-gradient(#333333 1px, transparent 1px)",
          maskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute top-6 left-4 opacity-60">
        <svg
          width="80"
          height="70"
          viewBox="0 0 171 152"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: "translateY(-15px) rotate(-8deg)",
            fill: "#666666",
          }}
        >
          <g>
            <rect
              x="-0.17"
              y="-17.47"
              width="130"
              height="160"
              rx="8"
              transform="rotate(-12 -0.17 -17.47)"
              fill="#1b1c1f"
            />
            <rect
              opacity="0.5"
              x="32.87"
              y="22.54"
              width="58"
              height="8"
              rx="4"
              transform="rotate(-12 32.87 22.54)"
              fill="white"
            />
            <rect
              opacity="0.5"
              x="39.52"
              y="53.84"
              width="58"
              height="8"
              rx="4"
              transform="rotate(-12 39.52 53.84)"
              fill="white"
            />
          </g>
        </svg>
      </div>
      <div className="absolute top-8 right-0 opacity-60">
        <svg
          width="90"
          height="80"
          viewBox="0 0 214 223"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: "translateY(-5px) rotate(8deg)" }}
        >
          <g>
            <rect
              x="64.55"
              y="8.5"
              width="130"
              height="160"
              rx="8"
              transform="rotate(12 64.55 8.5)"
              fill="#1b1c1f"
            />
            <rect
              opacity="0.5"
              x="78.47"
              y="58.49"
              width="58"
              height="8"
              rx="4"
              transform="rotate(12 78.47 58.49)"
              fill="white"
            />
            <rect
              opacity="0.5"
              x="71.81"
              y="89.79"
              width="58"
              height="8"
              rx="4"
              transform="rotate(12 71.81 89.79)"
              fill="white"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpotifyCard() {
  return (
    <div className="relative h-full p-6">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 168 168" style={{ width: 24, height: 24 }}>
          <path
            fill="#1ED760"
            d="M83.996.277C37.747.277.253 37.77.253 84.019c0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738l.001-.004zm38.404 120.78a5.217 5.217 0 01-7.18 1.73c-19.662-12.01-44.414-14.73-73.564-8.07a5.222 5.222 0 01-6.249-3.93 5.213 5.213 0 013.926-6.25c31.9-7.291 59.263-4.15 81.337 9.34 2.46 1.51 3.24 4.72 1.73 7.18zm10.25-22.805c-1.89 3.075-5.91 4.045-8.98 2.155-22.51-13.839-56.823-17.846-83.448-9.764-3.453 1.043-7.1-.903-8.148-4.35a6.538 6.538 0 014.354-8.143c30.413-9.228 68.222-4.758 94.072 11.127 3.07 1.89 4.04 5.91 2.15 8.976v-.001zm.88-23.744c-26.99-16.031-71.52-17.505-97.289-9.684-4.138 1.255-8.514-1.081-9.768-5.219a7.835 7.835 0 015.221-9.771c29.581-8.98 78.756-7.245 109.83 11.202a7.823 7.823 0 012.74 10.733c-2.2 3.722-7.02 4.949-10.73 2.739z"
          />
        </svg>
        <h2
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "1.125rem",
            fontWeight: 500,
            color: "white",
          }}
        >
          Now Playing
        </h2>
      </div>
      <p
        style={{
          marginTop: 8,
          fontSize: "1rem",
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 200,
          letterSpacing: "0.02em",
          color: "#d4d4d8",
          lineHeight: 1.6,
        }}
      >
        Currently listening to{" "}
        <span style={{ fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>
          Die With a Smile
        </span>{" "}
        by{" "}
        <span style={{ fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>
          Lady Gaga & Bruno Mars
        </span>
      </p>
      <div
        className="absolute -bottom-28 left-1/2 -translate-x-1/2"
        style={{ pointerEvents: "none" }}
      >
        <svg
          width="179"
          height="171"
          viewBox="0 0 179 171"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="89.5" cy="104.5" r="89.5" fill="#3C3C3F" />
          <circle
            cx="89.501"
            cy="104.5"
            r="87.06"
            stroke="#6C6D70"
            strokeWidth="1.3"
          />
          <circle
            cx="89.499"
            cy="104.5"
            r="80.3"
            stroke="#4D4E52"
            strokeWidth="0.5"
          />
          <circle
            cx="89.499"
            cy="104.5"
            r="69.56"
            stroke="#4D4E52"
            strokeWidth="0.5"
          />
          <circle
            cx="89.499"
            cy="104.5"
            r="65.98"
            stroke="#4D4E52"
            strokeWidth="0.5"
          />
          <circle
            cx="89.5"
            cy="104.5"
            r="49.87"
            stroke="#4D4E52"
            strokeWidth="0.5"
          />
          <circle
            cx="89.5"
            cy="104.5"
            r="39.13"
            fill="#4D4E52"
            stroke="#4D4E52"
            strokeWidth="0.5"
          />
          <circle cx="89.5" cy="104.5" r="3.58" fill="#4D4E52" />
          <circle
            cx="89.5"
            cy="104.5"
            r="3.33"
            stroke="white"
            strokeOpacity="0.3"
            strokeWidth="0.5"
          />
        </svg>
      </div>
    </div>
  );
}

export default function BentoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal-hidden");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("revealed"), i * 120);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full z-30"
      style={{
        marginTop: 80,
        marginBottom: 80,
        paddingTop: 40,
        paddingBottom: 40,
      }}
    >
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="reveal-hidden">
          <h2
            className="relative z-2 font-medium tracking-tight text-balance text-center"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 3.75rem)",
              marginBottom: 16,
              maxWidth: "36rem",
              margin: "0 auto 16px",
              textShadow:
                "0px 4px 8px rgba(255,255,255,.05), 0px 8px 30px rgba(255,255,255,.25)",
            }}
          >
            <p
              style={{
                marginBottom: 12,
                fontSize: "0.75rem",
                fontFamily: "'Outfit', sans-serif",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.7)",
                textTransform: "uppercase",
              }}
            >
              My Space
            </p>
            <span>
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 600,
                  color: "white",
                }}
              >
                Explore, experiment
              </span>{" "}
              <span
                style={{
                  fontFamily: "'Georgia', serif",
                  fontStyle: "italic",
                  background:
                    "linear-gradient(135deg, #6799fe, #a78bfa, #ec4899, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  backgroundSize: "200% 200%",
                  animation: "gradientX 4s ease infinite",
                  letterSpacing: "0.02em",
                }}
              >
                &amp;&amp; say hello
              </span>
            </span>
          </h2>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="reveal-hidden col-span-12 md:col-span-4 h-75">
            <div
              className="group relative flex size-full flex-col justify-between overflow-hidden rounded-xl"
              style={{
                background: "black",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 -20px 80px -20px rgba(255,255,255,0.12) inset",
                transition: "background 0.3s",
              }}
            >
              <ToolsCard />
              <div className="pointer-events-none z-10 flex flex-col gap-1 p-6">
                <h3
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    color: "#a3a3a3",
                    maxWidth: "32rem",
                  }}
                >
                  Stack
                </h3>
                <p
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#d4d4d4",
                  }}
                >
                  Check out my favorite tools and technologies.
                </p>
              </div>
              <div
                className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300"
                style={{ background: "transparent" }}
              />
            </div>
          </div>

          <div className="reveal-hidden delay-100 col-span-12 md:col-span-4 h-75">
            <a
              href="#contact"
              className="group col-span-6 flex flex-col justify-between overflow-hidden rounded-xl relative h-full w-full"
              style={{ textDecoration: "none" }}
            >
              <div
                className="group relative flex size-full flex-col justify-between overflow-hidden rounded-xl"
                style={{
                  background: "black",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 -20px 80px -20px rgba(255,255,255,0.12) inset",
                }}
              >
                <div
                  className="absolute right-4 bottom-4 z-999 flex h-9 w-9 rotate-6 items-center justify-center rounded-full opacity-0 transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:rotate-0 group-hover:opacity-100"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                >
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                    style={{ color: "#e5e5e5" }}
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.25 15.25V6.75H8.75"
                    />
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 7L6.75 17.25"
                    />
                  </svg>
                </div>
                <GuestbookCard />
                <div className="pointer-events-none z-10 flex flex-col gap-1 p-6">
                  <h3
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      color: "#a3a3a3",
                    }}
                  >
                    Guestbook
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#d4d4d4",
                    }}
                  >
                    Drop me an email to say hi!
                  </p>
                </div>
                <div className="user-select-none pointer-events-none absolute inset-0 z-30 bg-linear-to-tl from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-neutral-800/10" />
              </div>
            </a>
          </div>

          <div className="reveal-hidden delay-200 col-span-12 md:col-span-4 h-75">
            <div className="group card-bg flex size-full flex-col justify-between overflow-hidden rounded-xl relative">
              <div className="card-overlay" />
              <SpotifyCard />
              <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-neutral-800/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
