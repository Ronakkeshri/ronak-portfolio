"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";

const PROJECTS = [
  {
    title: "GitWrapped",
    subtitle: "GitHub Analytics Platform",
    description:
      "A modern GitHub analytics platform that transforms developer activity into visually engaging 'wrapped-style' yearly insights with interactive visualizations, contribution analytics, and responsive user experience.",
    image: "/gitw.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub API", "Charts"],
    github: "https://github.com/Ronakkeshri/GithubWrapper.git",
    live: "https://githubwrapper1.netlify.app/",
  },
  {
    title: "Nexus Dashboard",
    subtitle: "Real-time Analytics Interface",
    description:
      "A high-performance enterprise dashboard for visualizing complex data streams. Built with a custom WebGL rendering engine to smoothly animate thousands of data points simultaneously without frame drops.",
    tech: ["React", "Node.js", "WebGL", "Socket.io", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Aura Commerce",
    subtitle: "Premium E-Commerce Storefront",
    description:
      "A headless e-commerce solution delivering sub-second load times and a native app-like shopping experience. Integrates with Shopify Storefront API and features highly polished micro-interactions.",
    tech: ["Next.js", "Shopify API", "Framer Motion", "Zustand"],
    github: "https://github.com",
    live: "https://example.com",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
  },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [10, -10]);
  const rotateY = useTransform(x, [-150, 150], [-10, 10]);

  const spotlight = useMotionTemplate`
    radial-gradient(
      250px circle at ${mouseX}px ${mouseY}px,
      rgba(59,130,246,0.18),
      transparent 70%
    )
  `;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const centerX = e.clientX - rect.left - rect.width / 2;
    const centerY = e.clientY - rect.top - rect.height / 2;

    x.set(centerX);
    y.set(centerY);

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.03 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 18,
      }}
      className="h-full relative group"
    >
      {/* Spotlight Glow */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      />

      {children}
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">
            Featured Projects
          </h2>
          <div className="h-[1px] w-full max-w-[300px] bg-gray-800" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <TiltCard key={project.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden group hover:border-blue-500/30 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] transition-all duration-300 flex flex-col h-full relative z-20"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#030014]/40 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-blue-500 font-mono text-xs mb-2">
                    {project.subtitle}
                  </span>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-[15px] leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs md:text-sm rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 font-medium transition-all duration-300 hover:bg-blue-500/20 hover:shadow-md hover:shadow-blue-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}