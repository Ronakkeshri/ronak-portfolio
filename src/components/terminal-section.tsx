"use client";

import { motion, useInView } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { useRef, useState, useEffect } from "react";

export function TerminalSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        amount: 0.4,
    });

    const [animationKey, setAnimationKey] = useState(0);

    useEffect(() => {
        if (isInView) {
            setAnimationKey((prev) => prev + 1);
        }
    }, [isInView]);

    return (
        <section className="py-20 px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6 }}
                    className="rounded-2xl border border-blue-500/20 bg-black/60 backdrop-blur-xl shadow-[0_0_40px_rgba(59,130,246,0.08)] overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5 bg-white/[0.02]">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="ml-4 text-sm text-gray-400 font-mono">
                            ronak@portfolio: ~
                        </span>
                    </div>

                    {/* Body */}
                    <div className="p-6 md:p-8 font-mono text-sm md:text-base text-blue-400 leading-8 min-h-[280px]">
                        {isInView && (
                            <TypeAnimation
                                key={animationKey}
                                sequence={[
                                    "$ whoami → Ronak Kumar Keshri",
                                    800,

                                    "$ whoami → Ronak Kumar Keshri\n$ role → Full Stack Web Developer",
                                    800,

                                    "$ whoami → Ronak Kumar Keshri\n$ role → Full Stack Web Developer\n$ college → Asansol Engineering College",
                                    800,

                                    "$ whoami → Ronak Kumar Keshri\n$ role → Full Stack Web Developer\n$ college → Asansol Engineering College\n$ current_focus → Building scalable full-stack applications",
                                    800,

                                    "$ whoami → Ronak Kumar Keshri\n$ role → Full Stack Web Developer\n$ college → Asansol Engineering College\n$ current_focus → Building scalable full-stack applications\n$ problem_solving → DSA + real-world project building",
                                    800,

                                    "$ whoami → Ronak Kumar Keshri\n$ role → Full Stack Web Developer\n$ college → Asansol Engineering College\n$ current_focus → Building scalable full-stack applications\n$ problem_solving → DSA + real-world project building\n$ status → Open to internships & collaborations",
                                ]}
                                speed={65}
                                repeat={0}
                                cursor={true}
                                style={{
                                    whiteSpace: "pre-line",
                                    display: "block",
                                }}
                            />
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}