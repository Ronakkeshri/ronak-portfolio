"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">
            About Me
          </h2>
          <div className="h-[1px] w-full max-w-[300px] bg-gray-800" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-400 text-lg leading-relaxed"
          >
            <p>
              I’m Ronak Kumar Keshri, a Computer Science undergraduate at Asansol Engineering College with a strong passion for full-stack web development and building impactful digital products.
            </p>
            <p>
              My journey in tech started with curiosity and quickly evolved into building real-world projects, participating in hackathons, and continuously sharpening my development skills. From crafting intuitive frontend interfaces to exploring robust backend systems, I love solving practical problems through code.
            </p>
            <p>
              Beyond development, I actively explore emerging technologies, contribute to project-based learning, and constantly push myself to grow as a developer prepared for real-world engineering challenges.            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group w-full max-w-sm mx-auto md:ml-auto md:mr-0"
          >
            {/* Outline box */}
            <div className="absolute inset-0 border-2 border-blue-500 rounded-lg translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4 -z-10" />

            {/* Image container */}
            <div className="relative rounded-lg overflow-hidden bg-blue-500/20 z-10 aspect-square">
              <div className="absolute inset-0 bg-[#030014]/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
              <img
                src="/ronimage.png"
                alt="Ronak Kumar Keshri"
                className="object-cover rounded-2xl transition-all duration-500 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
