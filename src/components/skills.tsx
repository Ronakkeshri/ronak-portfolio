"use client";

import { motion } from "framer-motion";
import { Code2, Server, Wrench, Zap } from "lucide-react";

const TOP_CARDS = [
  {
    title: "Frontend",
    icon: <Code2 className="w-5 h-5 text-blue-500" />,
    skills: ["React", "JavaScript", "Next.js", "HTML", "CSS", "Tailwind CSS", "TypeScript"]
  },
  {
    title: "Backend",
    icon: <Server className="w-5 h-5 text-blue-500" />,
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Firebase"]
  },
  {
    title: "Tools & Platform",
    icon: <Wrench className="w-5 h-5 text-blue-500" />,
    skills: ["Git", "GitHub", "Postman", "Java", "C", "DSA"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
          >
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-xs font-bold tracking-wider text-blue-500 uppercase">
              Skills
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-white mb-6"
          >
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Expertise
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl"
          >
            A comprehensive toolkit of technologies and tools I use to build modern,
            scalable, and high-performance digital products.
          </motion.p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOP_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6 transition-all duration-500 group cursor-pointer hover:-translate-y-3 hover:scale-[1.03] hover:border-blue-500/40 hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20 transition-all duration-500 group-hover:bg-blue-500/25 group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                {card.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-6">
                {card.title}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {card.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-blue-500/10 hover:border-blue-400/30 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}