"use client";

import { motion } from "framer-motion";

const strengths = [
    "Urge to constantly upgrade in areas related to my specialization",
    "Self-belief, self-motivation and self-confident",
    "Strong On-Site Decision Making",
    "High Attention to Structural Detail",
];

export default function Strengths() {
    return (
        <section className="py-24 md:py-32 bg-dark text-white relative overflow-hidden">
            {/* Abstract geometric background lines */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                    <path d="M0,100 L100,0 L100,100 Z" fill="currentColor" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
                        Built on <span className="text-white/60">Discipline.</span><br />
                        Driven by <span className="text-accent">Precision.</span>
                    </h2>
                </motion.div>

                <div className="flex flex-col gap-6">
                    {strengths.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            className="flex items-center gap-4 pb-6 border-b border-white/10 last:border-0"
                        >
                            <span className="text-accent font-mono text-xl">0{i + 1}</span>
                            <p className="text-xl md:text-2xl font-light tracking-wide">{item}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
