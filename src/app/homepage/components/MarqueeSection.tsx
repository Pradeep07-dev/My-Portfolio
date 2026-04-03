"use client";

const words = [
  "Accessible",
  "Responsive",
  "Dynamic",
  "Scalable",
  "Search Optimized",
  "Interactive",
  "Secure",
  "Reliable",
  "Engaging",
];

function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="white"
      style={{ width: 20, height: 20, flexShrink: 0 }}
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  );
}

export default function MarqueeSection() {
  return (
    <section
      className="relative w-full z-10 overflow-hidden"
      style={{
        marginTop: "-20px",
        paddingTop: 40,
        paddingBottom: 40,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, #6799fe, #0255fb)",
          transform: "rotate(3deg) scaleX(1.1)",
          opacity: 0.6,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "linear-gradient(90deg, #6799fe, #0255fb)",
          padding: "6px 0 8px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            zIndex: 3,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "flex",
            gap: "1rem",
            padding: "8px 0",
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              style={{
                display: "flex",
                flexShrink: 0,
                gap: "1rem",
                animation: "marquee 30s linear infinite",
              }}
            >
              {words.map((word) => (
                <div
                  key={word}
                  className="inline-flex items-center gap-2 lg:gap-4"
                >
                  <span
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "clamp(0.875rem, 1.5vw, 1.25rem)",
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      color: "#f9fafb",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {word}
                  </span>
                  <StarIcon />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
