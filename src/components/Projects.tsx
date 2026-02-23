"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const projects = [
    {
        name: "Navin’s Starwood Towers",
        location: "Medavakkam, Chennai",
        image: "/project1.png",
    },
    {
        name: "House of Hiranandani",
        location: "Egattur, Chennai",
        image: "/project2.png",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 bg-background relative selection:bg-accent/20">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 md:mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark mb-4">
                        Featured <span className="text-accent">Projects.</span>
                    </h2>
                    <p className="text-lg text-foreground/60 max-w-2xl">
                        A selection of high-rise residential projects and premium developments where I have contributed to structural supervision and execution.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group relative rounded-3xl overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.1)] transition-all duration-500 border border-dark/5"
                        >
                            {/* Image Section */}
                            <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden bg-dark">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent" />
                            </div>

                            {/* Content Section Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 flex flex-col justify-end">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                                            {project.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-white/80 font-medium text-sm md:text-base">
                                            <MapPin size={16} />
                                            {project.location}
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                                        <ArrowUpRight size={24} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
