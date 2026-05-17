"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-start max-w-5xl">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-blue-500 font-semibold mb-4 text-lg md:text-xl tracking-wide flex items-center gap-2"
        >
          <span className="text-2xl">👋</span> Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-4 whitespace-nowrap"
        >
          Ronak Kumar Keshri.
        </motion.h1>

        {/* Typing Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-400 mb-8 min-h-[100px] md:min-h-[140px]"
        >
          <TypeAnimation
            sequence={[
              "I build scalable web applications.",
              2000,
              "I create modern full-stack products.",
              2000,
              "I turn ideas into digital reality.",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            cursor={true}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-12"
        >
          I’m a Full Stack Developer and Computer Science student focused on building modern, scalable, and high-performance digital experiences. From intuitive frontend interfaces to robust backend systems, I turn ideas into real-world products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-lg bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-all hover:scale-105 animate-glow-pulse"
          >
            View My Work
          </a>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.45)]"
          >
            Download Resume
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}