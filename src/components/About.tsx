"use client";

import { motion } from "framer-motion";
import { Building2, CheckCircle2, Ruler } from "lucide-react";

const counters = [
    { value: "2+", label: "Years Experience", icon: Ruler },
    { value: "2", label: "Major Projects", icon: Building2 },
    { value: "100%", label: "On-Site Supervision", icon: CheckCircle2 },
];

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 bg-background relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="grid md:grid-cols-2 gap-16 items-center"
                >
                    {/* Left: Image Placeholder */}
                    <div className="relative aspect-[4/5] md:aspect-square w-full rounded-2xl overflow-hidden bg-dark/5 border border-dark/10 group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/renju.webp"
                            alt="Civil Engineer Portrait"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-dark/10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-dark/60 via-dark/20 to-transparent pointer-events-none" />
                    </div>

                    {/* Right: Bio */}
                    <div className="flex flex-col gap-8">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark mb-6">
                                Building with <span className="text-accent">Precision.</span>
                            </h2>
                            <p className="text-lg text-foreground/70 leading-relaxed">
                                Dedicated and detail-oriented Civil Engineer with a strong foundation in structural analysis, infrastructure planning, and project management. Eager to contribute to innovative and sustainable engineering solutions by applying technical expertise and problem-solving skills in a dynamic and growth-oriented organization.
                            </p>
                        </div>

                        {/* Counters */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-dark/10 mt-4">
                            {counters.map((counter, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    className="flex flex-col gap-2"
                                >
                                    <counter.icon size={24} className="text-accent mb-2" />
                                    <span className="text-3xl md:text-4xl font-bold text-dark">{counter.value}</span>
                                    <span className="text-sm text-foreground/60 font-medium">{counter.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
