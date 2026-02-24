"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const responsibilities = [
    "Currently working on Bay Heaven Villa project at House of Hiranandani (Structural & Finishing side)",
    "Successfully completed Navind projects: two 21-floor towers (Structural side)",
    "Supervised daily site operations",
    "Ensured structural compliance and quality standards",
    "Coordinated with contractors and site teams",
    "Verified drawings and implementation accuracy",
    "Maintained project timeline efficiency",
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 md:py-32 bg-white relative">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark">
                            Professional <span className="text-accent">Experience.</span>
                        </h2>
                    </div>

                    <div className="relative border-l-2 border-dark/10 pl-8 ml-4 md:ml-0 md:pl-12 py-4">
                        {/* Timeline Node */}
                        <div className="absolute -left-[11px] top-4 w-5 h-5 rounded-full bg-white border-4 border-accent" />

                        <div className="flex flex-col mb-8">
                            <span className="text-accent font-semibold tracking-wide text-sm mb-2">Sep 2023 – Present</span>
                            <h3 className="text-2xl font-bold text-dark mb-1">Civil Engineer</h3>
                            <p className="text-lg text-foreground/60 font-medium">RSP United Infra Construction Pvt Ltd</p>
                        </div>

                        <ul className="flex flex-col gap-4">
                            {responsibilities.map((item, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15, duration: 0.5 }}
                                    className="flex items-start gap-3 text-foreground/80 leading-relaxed"
                                >
                                    <span className="text-accent text-xl leading-none mt-1">•</span>
                                    {item}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
