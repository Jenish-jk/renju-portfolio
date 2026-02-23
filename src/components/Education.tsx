"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationDetails = [
    {
        degree: "B.E - Civil Engineering",
        institution: "Ponjesly College of Engineering, Nagercoil",
        period: "Aug 2019 - Mar 2023"
    },
    {
        degree: "HSC",
        institution: "St.Mary Goretty Higher Secondary School",
        period: "July 2018 - Mar 2019"
    },
    {
        degree: "SSLC",
        institution: "Vivekanada Matriculation Higher Secondary School",
        period: "July 2016 - Mar 2017"
    }
];

export default function Education() {
    return (
        <section id="education" className="py-24 bg-background border-y border-dark/5 overflow-hidden">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center gap-6"
                >
                    <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-2">
                        <GraduationCap size={32} />
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark mb-12">
                        Educational <span className="text-accent">Background.</span>
                    </h2>

                    {/* Timeline Layout */}
                    <div className="flex flex-col gap-10 w-full relative">
                        {/* Center line for Desktop */}
                        <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-dark/5 via-dark/10 to-dark/5 md:-translate-x-1/2" />

                        {educationDetails.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.6 }}
                                className={`relative flex items-center ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}
                            >
                                {/* Node marker */}
                                <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 ring-4 ring-white z-10" />

                                {/* Content Card */}
                                <div className={`w-[calc(100%-50px)] ml-[50px] md:ml-0 md:w-[calc(50%-40px)] text-left bg-white p-6 md:p-8 rounded-3xl border border-dark/5 shadow-sm hover:shadow-md transition-shadow group ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                                    <span className="text-accent font-semibold tracking-wider text-sm uppercase block mb-3 group-hover:text-accent-hover transition-colors">{item.period}</span>
                                    <h3 className="text-2xl font-bold text-dark mb-2">{item.degree}</h3>
                                    <p className="text-lg text-foreground/70 font-medium">{item.institution}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
