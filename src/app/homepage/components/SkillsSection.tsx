"use client";

import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiGithub,
  SiMui,
  SiDrizzle,
  SiRedux,
  SiZod,
  SiGit,
  SiVercel,
  SiSanity,
} from "react-icons/si";

import { FaAws } from "react-icons/fa";

const skills = [
  { name: "ReactJS", icon: SiReact, color: "#61DAFB" },
  { name: "React Native", icon: SiReact, color: "#61DAFB" },
  { name: "NextJS", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Material UI", icon: SiMui, color: "#007FFF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Redux", icon: SiRedux, color: "#764ABC" },
  { name: "Zustand", icon: SiReact, color: "#443E38" },
  { name: "Zod", icon: SiZod, color: "#3E67B1" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { name: "ExpressJS", icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "NodeJS", icon: SiNodedotjs, color: "#339933" },
  { name: "Drizzle", icon: SiDrizzle, color: "#C5F74F" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
  { name: "Sanity", icon: SiSanity, color: "#F03E2F" },
];

export default function SkillsSection() {
  return (
    <section className="relative w-full py-24 bg-black text-white overflow-hidden">
      <div className="text-center mb-14">
        <p className="text-sm tracking-widest text-gray-400 mb-2">TECH STACK</p>

        <h2 className="text-4xl md:text-6xl font-bold">
          Behind the{" "}
          <span className="bg-linear-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text italic">
            Build
          </span>
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 px-6 max-w-5xl mx-auto">
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4.5 py-2.5 rounded-2xl
              bg-white/5 backdrop-blur-lg border border-white/10
              hover:border-purple-500/40 transition-all duration-300"
            >
              <Icon className="text-lg" style={{ color: skill.color }} />
              <span className="text-md text-[#d4d4d4]">{skill.name}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
