"use client";

import { useEffect, useState } from "react";

type Particle = {
    width: number;
    height: number;
    left: number;
    top: number;
    delay: number;
    duration: number;
};

export function FloatingParticles() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const generated = [...Array(20)].map(() => ({
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: Math.random() * 100,
            top: Math.random() * 100,
            delay: Math.random() * 10,
            duration: 12 + Math.random() * 10,
        }));

        setParticles(generated);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((particle, i) => (
                <span
                    key={i}
                    className="absolute rounded-full animate-float"
                    style={{
                        width: `${particle.width}px`,
                        height: `${particle.height}px`,
                        left: `${particle.left}%`,
                        top: `${particle.top}%`,
                        background: "rgba(59,130,246,0.35)",
                        boxShadow: "0 0 12px rgba(59,130,246,0.35)",
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}