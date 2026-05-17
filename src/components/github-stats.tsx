"use client";

import { motion } from "framer-motion";
import { GitBranch, Star, Users, BookOpen, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa6";

export function GithubStats() {
  const [stats, setStats] = useState({
    repos: "0",
    stars: "0",
    followers: "0",
    commits: "2.5k+",
  });

  useEffect(() => {
    async function fetchGithubStats() {
      try {
        const username = "octocat"; // Replace with actual
        const response = await fetch(`https://api.github.com/users/${username}`);
        const data = await response.json();
        
        if (data && !data.message) {
          setStats((prev) => ({
            ...prev,
            repos: data.public_repos?.toString() || "0",
            followers: data.followers?.toString() || "0",
            stars: "1.2k", // Needs extra logic for precise total stars across all repos
          }));
        }
      } catch (error) {
        console.error("Failed to fetch GitHub stats:", error);
      }
    }
    fetchGithubStats();
  }, []);

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <div className="p-3 bg-white/5 rounded-full border border-white/10 mb-6">
            <FaGithub className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Open Source Impact.
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />
          <p className="text-neutral-400 text-lg max-w-2xl">
            I actively contribute to open-source projects, build developer tools, and share my knowledge with the community.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { label: "Public Repositories", value: stats.repos, icon: <BookOpen className="w-6 h-6 text-blue-400" />, color: "border-blue-500/20" },
            { label: "Total Stars", value: stats.stars, icon: <Star className="w-6 h-6 text-yellow-400" />, color: "border-yellow-500/20" },
            { label: "Followers", value: stats.followers, icon: <Users className="w-6 h-6 text-green-400" />, color: "border-green-500/20" },
            { label: "Commits This Year", value: stats.commits, icon: <GitBranch className="w-6 h-6 text-purple-400" />, color: "border-purple-500/20" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card p-8 rounded-3xl flex flex-col items-center justify-center text-center border-b-4 ${stat.color} hover:-translate-y-2 transition-transform duration-300`}
            >
              <div className="mb-4 p-4 rounded-full bg-white/5 shadow-inner">{stat.icon}</div>
              <h3 className="text-4xl font-bold text-white mb-2 tracking-tight">{stat.value}</h3>
              <p className="text-sm font-medium text-neutral-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Contribution Graph Pattern */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-card p-8 md:p-12 rounded-3xl max-w-5xl mx-auto overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Activity className="w-32 h-32 text-white" />
          </div>
          
          <div className="relative z-10 w-full overflow-x-auto scrollbar-hide pb-4">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
              <GitBranch className="w-5 h-5 text-blue-400" />
              Contribution Activity (Last 12 Months)
            </h3>
            <div className="min-w-[800px]">
              <div className="flex gap-1.5 justify-between">
                {Array.from({ length: 52 }).map((_, col) => (
                  <div key={col} className="flex flex-col gap-1.5">
                    {Array.from({ length: 7 }).map((_, row) => {
                      const intensity = Math.random();
                      let bgColor = "bg-white/5 border border-white/5";
                      
                      if (intensity > 0.85) bgColor = "bg-green-400 border-green-500/50 shadow-[0_0_8px_rgba(74,222,128,0.4)]";
                      else if (intensity > 0.7) bgColor = "bg-green-500 border-green-600/50";
                      else if (intensity > 0.5) bgColor = "bg-green-700 border-green-800/50";
                      else if (intensity > 0.3) bgColor = "bg-green-900 border-green-900/50";
                      
                      return (
                        <div
                          key={`${col}-${row}`}
                          className={`w-3.5 h-3.5 rounded-sm ${bgColor} transition-all duration-300 hover:scale-125 cursor-crosshair`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-6 text-xs font-medium text-neutral-500 px-2">
                <span>Less</span>
                <div className="flex gap-1.5">
                  <div className="w-3.5 h-3.5 rounded-sm bg-white/5 border border-white/5" />
                  <div className="w-3.5 h-3.5 rounded-sm bg-green-900 border-green-900/50" />
                  <div className="w-3.5 h-3.5 rounded-sm bg-green-700 border-green-800/50" />
                  <div className="w-3.5 h-3.5 rounded-sm bg-green-500 border-green-600/50" />
                  <div className="w-3.5 h-3.5 rounded-sm bg-green-400 border-green-500/50" />
                </div>
                <span>More</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
