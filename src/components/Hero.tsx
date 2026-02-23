"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" as const },
        },
    };

    return (
        <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-dark">
            {/* Blueprint background grid effect */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]" />

            {/* Parallax Content */}
            <motion.div
                style={{ y, opacity }}
                className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-20"
            >
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl"
                >
                    <motion.div variants={itemVariants} className="flex flex-col gap-2 mb-8">
                        <span className="text-accent font-semibold tracking-wider uppercase text-sm md:text-base">
                            Renju R · Civil Engineer & Site Supervisor
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight mb-8"
                    >
                        Engineering <span className="text-white/60">Structures.</span><br />
                        Supervising <span className="text-white/60">Excellence.</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-lg md:text-xl text-white/50 max-w-2xl mb-12 leading-relaxed font-light"
                    >
                        Detail-oriented Civil Engineer specializing in structural supervision, site execution, and high-rise residential project management.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5">
                        <a
                            href="/Renju_R_Resume.pdf"
                            download
                            className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-medium transition-all group"
                        >
                            <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
                            Download Resume
                        </a>
                        <a
                            href="#projects"
                            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-medium transition-all group"
                        >
                            View Projects
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent"
                />
            </motion.div>
        </section>
    );
}
