import React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Pradeep Reddy Portfolio — Software Engineer & Full-Stack Developer",
  description:
    "Portfolio of a software engineer with 2+ years building full-stack apps with React, React Native, Next.js, Node.js, TypeScript and cloud infrastructure.",
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <script type="module" async src="js/module1.js" />
        <script type="module" defer src="js/module2.js" />
      </body>
    </html>
  );
}
