"use client";

import React, { useEffect, useState, useRef } from "react";
import AppLogo from "@/src/components/ui/AppLogo";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (label: string, href: string) => {
    setActiveItem(label);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileOpen &&
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen]);

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-10 z-40 hidden md:block"
        style={{ background: "rgba(0,0,0,0.05)", backdropFilter: "blur(2px)" }}
      />

      <header
        className="fixed top-5 md:top-10 left-0 right-0 z-50 w-full transition-all duration-300"
        style={{
          background: scrolled ? "rgba(0,0,0,0.2)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "blur(2px)",
        }}
      >
        <div className="md:hidden absolute top-3 right-6 z-50">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-full bg-white/10 text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <>
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </>
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-200 bg-black/80 backdrop-blur-sm flex justify-end">
            <div
              className="w-[80%] max-w-71.25 top-3 right-4 h-75 bg-bg-2 border-2 border-gray-600/50 rounded-4xl p-6 pt-16 relative"
              ref={panelRef}
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                </svg>
              </button>

              <nav className="flex flex-col gap-6 mt-6">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.label, item.href)}
                    className="text-lg text-left"
                    style={{
                      color:
                        activeItem === item.label
                          ? "#fff"
                          : "rgba(255,255,255,0.7)",
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )}

        <div className="md:hidden absolute top-0 left-4 z-50 flex items-center h-16">
          <AppLogo
            size={40}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        </div>

        <nav className="mx-auto max-w-105 px-0 hidden md:block">
          <div className="flex items-center justify-center relative w-full">
            <div
              className="absolute flex items-center"
              style={{ left: -160, transition: "left 0.3s ease" }}
            >
              <AppLogo
                size={85}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
            </div>

            <ul
              className="flex items-center justify-center gap-1 relative"
              style={{
                borderRadius: 9999,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.05)",
                padding: "4px 6px",
                listStyle: "none",
                margin: 0,
                width: "auto",
              }}
            >
              {navItems.map((item) => (
                <li key={item.label} className="relative">
                  <button
                    onClick={() => handleNavClick(item.label, item.href)}
                    style={{
                      display: "inline-block",
                      padding: "6px 16px",
                      borderRadius: 9999,
                      fontSize: "0.875rem",
                      fontWeight: 300,
                      fontFamily: "'Outfit', sans-serif",
                      color:
                        activeItem === item.label
                          ? "rgba(255,255,255,0.95)"
                          : "rgba(255,255,255,0.7)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      transition: "color 0.3s ease",
                      position: "relative",
                    }}
                    onMouseEnter={(e) => {
                      if (activeItem !== item.label)
                        (e.currentTarget as HTMLElement).style.color =
                          "rgba(255,255,255,0.85)";
                    }}
                    onMouseLeave={(e) => {
                      if (activeItem !== item.label)
                        (e.currentTarget as HTMLElement).style.color =
                          "rgba(255,255,255,0.7)";
                    }}
                  >
                    {item.label}
                    {activeItem === item.label && (
                      <span
                        style={{
                          position: "absolute",
                          top: -9,
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: 32,
                          height: 4,
                          borderRadius: "0 0 4px 4px",
                          background: "white",
                          display: "block",
                        }}
                      />
                    )}
                  </button>
                </li>
              ))}
              {/* <li>
                <button
                  onClick={() => handleNavClick("Contact", "#contact")}
                  className="relative inline-block cursor-pointer"
                  style={{
                    height: "100%",
                    borderRadius: 9999,
                    background: "rgba(255,255,255,0.1)",
                    padding: "6px 16px",
                    fontSize: "0.875rem",
                    fontWeight: 300,
                    fontFamily: "'Outfit', sans-serif",
                    color: "rgba(255,255,255,0.7)",
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.3s, color 0.3s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.15)";
                    (e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.9)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.1)";
                    (e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.7)";
                  }}
                >
                  Book a Call
                </button>
              </li> */}
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}
