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
    title: "ShopStream",
    description:
      "Full-stack e-commerce platform with real-time inventory, Stripe payments, and a React Native companion app. Handles 10k+ daily transactions with Redis-cached product feeds.",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Redis",
      "PostgreSQL",
      "React Native",
    ],
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_1a0689cb4-1773122004391.png",
    imageAlt:
      "E-commerce dashboard with product grid and analytics charts on dark screen",
    year: "2025",
    link: "#",
    featured: true,
  },
  {
    id: 2,
    title: "FlowBoard",
    description:
      "Collaborative project management tool with GraphQL subscriptions for live updates, drag-and-drop Kanban, and role-based access control.",
    tags: ["React", "GraphQL", "Express", "PostgreSQL", "Redux"],
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_181fdde7f-1772381660696.png",
    imageAlt:
      "Kanban board interface with colored task cards and team collaboration features",
    year: "2024",
    link: "#",
  },
  {
    id: 3,
    title: "PulseAPI",
    description:
      "Lightweight API monitoring service deployed on AWS Lambda. Sends Slack/email alerts for downtime with sub-second detection.",
    tags: ["Node.js", "AWS", "TypeScript", "tRPC", "MySQL"],
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_1f7af26c2-1774501099667.png",
    imageAlt:
      "API monitoring dashboard showing uptime graphs and alert status indicators",
    year: "2024",
    link: "#",
  },
  {
    id: 4,
    title: "NativeNotes",
    description:
      "Offline-first note-taking React Native app with Zustand state management, markdown support, and iCloud/Google Drive sync.",
    tags: ["React Native", "Zustand", "TypeScript", "JavaScript"],
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_124601b7b-1768496418860.png",
    imageAlt:
      "Mobile notes app showing clean list of notes with markdown preview on smartphone",
    year: "2025",
    link: "#",
  },
];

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
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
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
          <a
            href={project.link}
            aria-label={`Open ${project.title}`}
            style={{
              color: "var(--fg-muted)",
              flexShrink: 0,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--fg-muted)")
            }
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 12L12 4M12 4H6M12 4v6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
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
  );
}
