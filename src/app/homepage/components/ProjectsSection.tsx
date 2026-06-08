"use client";

import { useEffect, useRef } from "react";
import AppImage from "@/src/components/ui/AppImage";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  year: string;
  link: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Labtin Diagnostics",
    description:
      "Comprehensive laboratory management platform that digitizes diagnostic workflows by centralizing patient records, doctor information, test management and report generation. Enables real-time report delivery, customizable print templates and streamlined operations for diagnostic centers.",
    tags: ["Next.js", "TypeScript", "Redux", "tRPC", "Drizzle", "MySQL"],
    image: "/assets/projects/LabAuto.png",
    imageAlt:
      "Laboratory management dashboard with patient records, reports and workflow management",
    year: "2024",
    link: "https://labauto.in/",
    featured: true,
  },
  {
    id: 2,
    title: "ResumeLens",
    description:
      "AI-powered resume builder that lets users create, customize, and download professional CVs in minutes. Features multiple templates, live preview links and PDF export with Gemini-powered assistance.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "Redux",
      "MongoDB",
      "Gemini-3-flash",
      "ImageKit",
    ],
    image: "/assets/projects/ResumeLens.png",
    imageAlt:
      "AI resume builder interface with customizable templates and live preview",
    year: "2025",
    link: "https://resume-lens-sigma.vercel.app/",
    featured: true,
  },
  {
    id: 3,
    title: "OneInbox",
    description:
      "Collaborative shared inbox platform enabling teams to manage support emails in real-time with role-based access, workflow tracking, and secure domain-based email handling.",
    tags: ["Next.js", "Postmark", "Supabase", "Typescript"],
    image: "/assets/projects/OneInbox.png",
    imageAlt:
      "Team email dashboard with shared inbox, activity tracking, and workflow stages",
    year: "2025",
    link: "https://one-inbox.vercel.app/",
    featured: true,
  },
  {
    id: 4,
    title: "2D Research Canvas",
    description:
      "Visual research and knowledge mapping platform that helps users organize, connect and explore information on an infinite canvas. Designed for researchers and learners to transform scattered notes into structured insights through an intuitive spatial workspace.",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "React Flow",
      "Zustand",
    ],
    image: "/assets/projects/ResearchCanvas.png",
    imageAlt:
      "Interactive 2D research canvas with connected notes and visual knowledge mapping",
    year: "2026",
    link: "https://research-canvas-two.vercel.app/",
    featured: true,
  },
  {
    id: 5,
    title: "HabitFlow",
    description:
      "Modern habit tracker app built with React Native and Appwrite, featuring real-time sync, streak tracking, authentication and a clean mobile-first UI.",
    tags: ["React Native", "Expo", "Appwrite", "Typescript"],
    image: "/assets/projects/HabitFlow.png",
    imageAlt:
      "Mobile habit tracker app showing streaks, completed habits, and clean UI",
    year: "2026",
    link: "https://github.com/Pradeep07-dev/habit-flow",
    featured: true,
  },
  {
    id: 6,
    title: "MovieSaga",
    description:
      "Movie discovery app that provides detailed information on movies, TV shows and series with trailers, cast details, ratings and watchlist functionality using MovieDB API.",
    tags: ["React", "Material UI", "MovieDB API"],
    image: "/assets/projects/MovieSaga.png",
    imageAlt:
      "Movie browsing interface showing posters, ratings, and trailer previews",
    year: "2024",
    link: "https://movie-saga-two.vercel.app/",
    featured: true,
  },
];

console.log();

export default function ProjectsSection() {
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
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: "120px 0", background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="reveal-hidden mb-16">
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
              Selected Work
            </p>
            <span>
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 600,
                  color: "white",
                }}
              >
                Project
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
                Vault
              </span>
            </span>
          </h2>
        </div>

        <div className="bento-grid">
          <div className="bento-a reveal-hidden">
            <ProjectCard project={projects[0]} large />
          </div>

          <div className="bento-b reveal-hidden delay-100">
            <ProjectCard project={projects[1]} />
          </div>

          <div className="bento-c reveal-hidden delay-200">
            <ProjectCard project={projects[2]} />
          </div>

          <div className="bento-d reveal-hidden delay-300">
            <ProjectCard project={projects[3]} wide />
          </div>

          <div className="bento-c reveal-hidden delay-200">
            <ProjectCard project={projects[4]} wide />
          </div>

          <div className="bento-d reveal-hidden delay-300">
            <ProjectCard project={projects[5]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  large,
  wide,
}: {
  project: Project;
  large?: boolean;
  wide?: boolean;
}) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full"
    >
      <div
        className="project-card h-full"
        style={{ display: "flex", flexDirection: wide ? "row" : "column" }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
            ...(wide
              ? { width: "40%", minHeight: 200 }
              : { height: large ? 260 : 180 }),
          }}
        >
          <AppImage
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            style={{
              transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
              filter: "grayscale(20%) brightness(0.85)",
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
              (e.currentTarget as HTMLImageElement).style.transform =
                "scale(1.05)";
              (e.currentTarget as HTMLImageElement).style.filter =
                "grayscale(0%) brightness(1)";
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
              (e.currentTarget as HTMLImageElement).style.transform =
                "scale(1)";
              (e.currentTarget as HTMLImageElement).style.filter =
                "grayscale(20%) brightness(0.85)";
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              padding: "3px 8px",
              background: "rgba(12,12,12,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 6,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10,
              color: "var(--fg-muted)",
              backdropFilter: "blur(8px)",
            }}
          >
            {project.year}
          </div>
        </div>

        <div
          style={{
            padding: "20px 24px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <h3
              className="font-sans font-semibold"
              style={{
                fontSize: large ? "1.25rem" : "1.05rem",
                color: "var(--fg)",
                lineHeight: 1.2,
              }}
            >
              {project.title}
            </h3>
          </div>

          <p
            style={{
              color: "var(--fg-muted)",
              fontSize: "0.85rem",
              lineHeight: 1.65,
              flex: 1,
            }}
          >
            {project.description}
          </p>

          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}
          >
            {project.tags.map((tag) => (
              <span key={tag} className="tech-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
