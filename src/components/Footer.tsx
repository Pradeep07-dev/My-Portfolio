import AppLogo from "@/src/components/ui/AppLogo";

export default function Footer() {
  return (
    <footer className="relative w-full bg-black py-8 overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 lg:flex lg:px-4 xl:px-0">
        <div className="flex w-full py-6 text-sm">
          <div>
            <div className="flex flex-col gap-y-6">
              <div className="inline-block -ml-2.5 md:-ml-5">
                <AppLogo
                  size={80}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                />
              </div>
              <p
                style={{
                  width: 240,
                  lineHeight: 1.4,
                  color: "#d1d5db",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                I&apos;m Pradeep Reddy - a full-stack developer, problem solver
                &amp; creative builder. Thanks for checking out my site!
              </p>
            </div>
            <p
              style={{
                marginTop: 24,
                color: "#d1d5db",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              &copy; 2026 Pradeep Reddy
            </p>
          </div>

          <div className="gap-3 flex w-full items-end justify-end md:pe-16">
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

        <div className="flex w-full flex-col items-start py-6 text-xs lg:pl-16">
          <div className="inline-flex items-start w-full">
            <div className="hidden md:flex md:flex-row md:items-start md:w-full">
              <div>
                <span
                  style={{
                    display: "inline-block",
                    marginBottom: 16,
                    fontSize: "1rem",
                    fontWeight: 500,
                    fontFamily: "'Outfit', sans-serif",
                    color: "white",
                  }}
                >
                  General
                </span>
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    fontSize: "0.875rem",
                    color: "#d1d5db",
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {[
                    { label: "Home", href: "#hero" },
                    { label: "About", href: "#about" },
                    { label: "Work", href: "#projects" },
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          color: "inherit",
                          textDecoration: "none",
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLElement).style.color =
                            "#ffffff")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLElement).style.color =
                            "#d1d5db")
                        }
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ marginLeft: 170 }}>
                <span
                  style={{
                    display: "inline-block",
                    marginBottom: 16,
                    fontSize: "1rem",
                    fontWeight: 500,
                    fontFamily: "'Outfit', sans-serif",
                    color: "white",
                  }}
                >
                  More
                </span>
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    fontSize: "0.875rem",
                    color: "#d1d5db",
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {[
                    { label: "Contact", href: "#contact" },
                    { label: "Experience", href: "#experience" },
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          color: "inherit",
                          textDecoration: "none",
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLElement).style.color =
                            "#ffffff")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLElement).style.color =
                            "#d1d5db")
                        }
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex md:hidden w-full">
              <div className="flex flex-row w-full">
                <div className="mr-12">
                  <span
                    style={{
                      display: "inline-block",
                      marginBottom: 16,
                      fontSize: "1rem",
                      fontWeight: 500,
                      fontFamily: "'Outfit', sans-serif",
                      color: "white",
                    }}
                  >
                    General
                  </span>
                  <ul
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      fontSize: "0.875rem",
                      color: "#d1d5db",
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    {[
                      { label: "Home", href: "#hero" },
                      { label: "About", href: "#about" },
                      { label: "Work", href: "#projects" },
                    ].map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            color: "inherit",
                            textDecoration: "none",
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      marginBottom: 16,
                      fontSize: "1rem",
                      fontWeight: 500,
                      fontFamily: "'Outfit', sans-serif",
                      color: "white",
                    }}
                  >
                    More
                  </span>
                  <ul
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      fontSize: "0.875rem",
                      color: "#d1d5db",
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    {[
                      { label: "Contact", href: "#contact" },
                      { label: "Experience", href: "#experience" },
                    ].map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            color: "inherit",
                            textDecoration: "none",
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
