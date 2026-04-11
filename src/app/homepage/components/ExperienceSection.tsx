"use client";

import { useEffect, useRef, useState } from "react";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "VCI Technology",
    role: "Software Engineer",
    period: "July 2024 — Nov 2025",
    location: "Remote",
    bullets: [
      "Built and maintained responsive, production-ready user interfaces using React.js, Next.js, TypeScript and JavaScript, ensuring consistent UX across desktop and mobile and reducing UI defects by 15-20%.",
      "Developed and shipped frontend features focusing on clean UI, accessibility and performance optimization, resulting in 20-25% faster page load times",
      "Implemented scalable state management using Redux Toolkit and modern React patterns (hooks, context), improving code maintainability and reducing unnecessary component re-renders",
    ],
    tech: [
      "React",
      "Next.js",
      "tRPC",
      "PostgreSQL",
      "Redux",
      "TypeScript",
      "Sanity",
    ],
  },
  {
    company: "Freelance",
    role: "Web Developer",
    period: "Aug 2023 — June 2024",
    location: "Remote",
    bullets: [
      "Developed and deployed full-stack web applications including HRM systems and diagnostic platforms, focusing on performance, scalability and user experience.",
      "Built responsive static websites for clients such as legal professionals, ensuring clean UI, fast load times and mobile optimization.",
      "Collaborated with clients to gather requirements, customize solutions and deliver projects end-to-end—from development to deployment and maintenance.",
    ],
    tech: [
      "React",
      "JavaScript",
      "Next.js",
      "Node.js",
      "Express",
      "Typescript",
      "MySQL",
      "Prisma",
      "PostgreSQL",
    ],
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal-hidden");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("revealed"), i * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ padding: "80px 0", background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="reveal-hidden flex items-end justify-center mb-16 flex-wrap gap-2 md:justify-end md:mr-5 lg:justify-end lg:mr-32">
          <div className="text-center mb-14">
            <p className="text-sm tracking-widest text-gray-400 mb-2">CAREER</p>

            <h2 className="text-4xl md:text-6xl font-bold">
              Work{" "}
              <span className="bg-linear-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text italic">
                Experience
              </span>
            </h2>
          </div>
          <a
            href="/assets/Resume-Pradeep-Reddy.pdf"
            download="Pradeep_Reddy_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn-ghost "
            style={{ fontSize: "12px", padding: "10px 18px" }}
          >
            Download CV →
          </a>
        </div>

        <div>
          {experiences.map((exp, i) => (
            <ExperienceRow key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceRow({ exp, index }: { exp: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      className={`exp-row reveal-hidden delay-${(index + 1) * 100}`}
      style={{ paddingBottom: 0 }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "28px 0",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 16,
          alignItems: "center",
          textAlign: "left",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px 32px",
            alignItems: "baseline",
          }}
        >
          <span
            className="font-sans font-semibold"
            style={{ fontSize: "1.1rem", color: "var(--fg)" }}
          >
            {exp.company}
          </span>
          <span className="font-mono glow-blue" style={{ fontSize: "12px" }}>
            {exp.role}
          </span>
          <span
            className="font-mono"
            style={{ fontSize: "11px", color: "var(--fg-muted)" }}
          >
            {exp.period}
          </span>
          <span
            className="font-mono"
            style={{ fontSize: "11px", color: "var(--fg-subtle)" }}
          >
            {exp.location}
          </span>
        </div>

        <div
          style={{
            width: 28,
            height: 28,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--fg-muted)",
            transition: "transform 0.3s ease, border-color 0.3s ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            flexShrink: 0,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 2v8M2 6h8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      <div
        style={{
          overflow: "hidden",
          maxHeight: open ? 400 : 0,
          transition: "max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div style={{ paddingBottom: 28, paddingLeft: 0 }}>
          <ul style={{ marginBottom: 16, paddingLeft: 0, listStyle: "none" }}>
            {exp.bullets.map((bullet) => (
              <li
                key={bullet}
                style={{
                  color: "var(--fg-muted)",
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  marginBottom: 8,
                  paddingLeft: 16,
                  position: "relative",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "0.55em",
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#6799fe",
                    opacity: 0.6,
                  }}
                />
                {bullet}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {exp.tech.map((t) => (
              <span key={t} className="tech-pill">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
