"use client";

import { motion } from "framer-motion";
import { Sparkles, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center">

        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111928] border border-white/5 mb-8"
        >
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span className="text-xs font-semibold text-blue-400 tracking-wider">LET'S CONNECT</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight"
        >
          Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Together</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Open to exciting opportunities, impactful collaborations, and innovative product ideas. Whether it’s building scalable web applications, crafting seamless digital experiences, or solving real-world problems through technology — I’d love to connect.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-blue-400 text-base md:text-lg font-medium mb-16"
        >
          Let’s turn ideas into exceptional digital experiences 🚀
        </motion.p>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Mail className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-500 tracking-wider mb-1">EMAIL</p>
              <p className="text-white font-medium text-sm md:text-base break-all">keshrirounak314@gmail.com</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-500 tracking-wider mb-1">LOCATION</p>
              <p className="text-white font-medium text-sm md:text-base">Raniganj, West Bengal, India</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Large Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="max-w-4xl mx-auto relative p-8 md:p-14 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 overflow-hidden"
        >
          {/* Top glow line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

          <div className="flex flex-col items-center justify-center relative z-10">
            {/* Glowing Icon */}
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative">
              <Mail className="w-8 h-8 text-blue-400 relative z-10" />
            </div>

            <p className="text-gray-300 text-sm md:text-base text-center max-w-xl mx-auto mb-8">
              Have an idea, opportunity, or collaboration in mind? Let’s connect and build something remarkable together.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=keshrirounak314@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
            >
              <Mail className="w-5 h-5" />
              Send Message
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </a>

            <div className="mt-12 flex items-center gap-4 text-sm text-gray-400">
              <span className="font-medium">Or connect with me:</span>

              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/ronak-kumar-keshri-486b9228b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-colors hover:text-white"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/Ronakkeshri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-colors hover:text-white"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
