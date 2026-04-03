"use client";

import { useEffect, useRef } from "react";

function AboutSection() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full z-30"
      style={{
        marginTop: 48,
        marginBottom: 80,
        paddingLeft: 16,
        paddingRight: 16,
      }}
    >
      <div
        className="max-w-full sm:max-w-[80%] md:max-w-[70%] lg:max-w-[60%] mx-auto lg:mx-0 lg:ml-auto"
        style={{ paddingRight: "clamp(0px, 5vw, 80px)" }}
      >
        <div className="reveal-hidden">
          <h2
            className="relative z-2 font-medium tracking-tight text-center lg:text-left text-balance"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 3.75rem)",
              marginBottom: 32,
              marginTop: "clamp(48px, 8vw, 112px)",
              textShadow:
                "rgba(255,255,255,0.05) 0px 4px 8px, rgba(255,255,255,0.25) 0px 8px 30px",
            }}
          >
            <p
              style={{
                marginBottom: 8,
                fontSize: "0.75rem",
                fontFamily: "'Outfit', sans-serif",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.7)",
                textTransform: "uppercase",
              }}
            >
              KNOW ABOUT ME
            </p>
            <span>
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 600,
                  color: "white",
                }}
              >
                Full-Stack Developer and a little bit of{" "}
              </span>
              <span
                style={{
                  fontFamily: "'Georgia', serif",
                  fontStyle: "italic",
                  letterSpacing: "0.02em",
                  background:
                    "linear-gradient(135deg, #6799fe, #a78bfa, #ec4899, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  backgroundSize: "200% 200%",
                  animation: "gradientX 4s ease infinite",
                }}
              >
                everything
              </span>
            </span>
          </h2>
        </div>

        <div
          className="reveal-hidden delay-100 relative z-5 mx-auto flex max-w-full sm:max-w-xl flex-col text-center lg:mx-0 lg:max-w-137.5 lg:text-left"
          style={{
            gap: "clamp(16px, 3vw, 32px)",
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(0.875rem, 1.5vw, 1.125rem)",
            fontWeight: 300,
            letterSpacing: "0.02em",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.7,
          }}
        >
          <p>
            I&apos;m Pradeep Reddy, a full-stack developer passionate about
            creating dynamic web experiences. From frontend to backend, I thrive
            on solving complex problems with clean, efficient code. My expertise
            spans React, React Native, Next.js, and Node.js and I&apos;m always
            eager to learn more.
          </p>
          <p>
            When I&apos;m not immersed in work, I&apos;m exploring new ideas and
            staying curious. Life&apos;s about balance, and I love embracing
            every part of it.
          </p>
          <p>I believe in waking up each day eager to make a difference!</p>

          <div className="flex gap-3 mx-auto -mt-2 md:-mt-4 w-fit lg:mx-0">
            {[
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/pradeep-reddy-1461201b3/",
                icon: (
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    height="20"
                    width="20"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
              },
              {
                label: "GitHub",
                href: "https://github.com/Pradeep07-dev",
                icon: (
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    height="20"
                    width="20"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                ),
              },
              // {
              //   label: "Twitter",
              //   href: "#",
              //   icon: (
              //     <svg
              //       stroke="currentColor"
              //       fill="none"
              //       strokeWidth="1.5"
              //       viewBox="0 0 24 24"
              //       strokeLinecap="round"
              //       strokeLinejoin="round"
              //       height="20"
              //       width="20"
              //     >
              //       <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              //     </svg>
              //   ),
              // },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#d4d4d4", transition: "color 0.2s" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#ffffff")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#d4d4d4")
                }
              >
                <span className="sr-only">{social.label}</span>
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <a
          href="#experience"
          className="group reveal-hidden delay-200 flex w-fit mx-auto lg:mx-0 items-center justify-center gap-2 mt-8 lg:mt-10 lg:justify-start"
          style={{
            fontFamily: "'Outfit', sans-serif",
            color: "#d4d4d4",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "#ffffff")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "#d4d4d4")
          }
        >
          More about me
          <div
            style={{
              width: 24,
              height: 24,
              overflow: "hidden",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.05)",
              transition: "background 0.5s",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 48,
                transform: "translateX(-50%)",
                transition: "transform 0.5s ease-in-out",
              }}
              className="group-hover:transform-[translateX(0)!important]"
            >
              <span
                style={{
                  display: "flex",
                  width: 24,
                  height: 24,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
              <span
                style={{
                  display: "flex",
                  width: 24,
                  height: 24,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

export default AboutSection;
