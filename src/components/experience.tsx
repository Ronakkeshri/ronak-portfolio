"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const EXPERIENCES = [
  {
    title: "B.Tech in Computer Science Engineering",
    company: "Asansol Engineering College",
    date: "2023 - 2027",
    description:
      "Currently pursuing Computer Science Engineering while building full-stack web applications, strengthening problem-solving skills, and continuously exploring modern web technologies.",
    skills: ["Java", "C", "DSA", "Web Development", "Actively learning system design, backend scalability, and advanced web engineering."]
  },
  {
    title: "Smart India Hackathon 2024",
    company: "TripHaven Project",
    date: "2024",
    description:
      "Worked on TripHaven as a Team Leader, a tourism-tech platform focused on enhancing travel experiences with chatbot assistance and emergency support while collaborating in a fast-paced hackathon environment.",
    skills: ["HTML", "CSS", "JavaScript", "Frontend", "Hackathon"]
  },
  {
    title: "Full Stack Development Journey",
    company: "Self-Learning & Project Building",
    date: "2026 - Present",
    description:
      "Actively building modern full-stack web applications using React, Next.js, Node.js, MongoDB, and REST APIs while focusing on scalable architecture, responsive UI, and real-world project development.",
    skills: ["React", "Next.js", "Node.js", "MongoDB", "REST APIs"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">
            Experience & Journey
          </h2>
          <div className="h-[1px] w-full max-w-[300px] bg-gray-800" />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-[21px] w-[2px] bg-gray-800" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-14"
              >
                {/* Circle Marker */}
                <div className="absolute left-0 top-1 w-[44px] h-[44px] rounded-full bg-[#030014] border-2 border-blue-500 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(37,99,235,0.3)]">
                  <Briefcase className="w-4 h-4 text-blue-500" />
                </div>

                {/* Content Card */}
                <div className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-2xl hover:border-blue-500/30 transition-colors group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {exp.title} <span className="text-blue-500">@ {exp.company}</span>
                    </h3>
                    <span className="text-sm font-mono text-gray-500 shrink-0">{exp.date}</span>
                  </div>

                  <p className="text-gray-400 text-[15px] leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-mono rounded-full border border-blue-500/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
