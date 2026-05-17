"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const links = ["About", "Skills", "Experience", "Projects"];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["about", "skills", "experience", "projects", "contact"];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      let currentSection = "";

      for (const section of sections) {
        const el = document.getElementById(section);

        if (el) {
          if (
            scrollPosition >= el.offsetTop &&
            scrollPosition < el.offsetTop + el.offsetHeight
          ) {
            currentSection = section;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll(); // initial check
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-black/25 backdrop-blur-2xl border-b border-blue-500/10 shadow-[0_8px_40px_rgba(59,130,246,0.08)] py-4"
          : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 border border-blue-500/20 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.15)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            <span className="text-2xl font-bold text-blue-500 tracking-tight">
              R
            </span>
          </div>

          <span className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors duration-300">
            Ronak Keshri
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => {
            const sectionId = link.toLowerCase();

            return (
              <a
                key={link}
                href={`#${sectionId}`}
                className={`relative px-4 py-2 text-[15px] font-medium rounded-xl transition-all duration-300 hover:text-white hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:scale-105 ${activeSection === sectionId
                    ? "text-white"
                    : "text-gray-300"
                  }`}
              >
                {link}

                {activeSection === sectionId && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute left-2 right-2 -bottom-1 h-[2px] bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 35,
                    }}
                  />
                )}
              </a>
            );
          })}

          <a
            href="#contact"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]"
          >
            Get in Touch
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="px-5 py-3 text-center font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all"
          >
            Get in Touch
          </a>
        </motion.div>
      )}
    </header>
  );
}