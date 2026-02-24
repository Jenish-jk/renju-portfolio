"use client";

import { motion } from "framer-motion";
import { PenTool, Box, Presentation, ClipboardCheck, HardHat, ShieldCheck, Ruler, ShoppingCart, FileText, Pickaxe, ShieldAlert } from "lucide-react";

const skills = [
    { name: "Site Safety Operations", icon: ShieldAlert, highlight: true },
    { name: "Statutory Documentation", icon: FileText, highlight: true },
    { name: "Purchase & Procurement", icon: ShoppingCart, highlight: true },
    { name: "Quantity Surveying", icon: Ruler },
    { name: "Bar Bending Schedule (BBS)", icon: Pickaxe },
    { name: "AutoCAD", icon: PenTool },
    { name: "SketchUp", icon: Box },
    { name: "MS Office", icon: Presentation },
    { name: "Structural Planning", icon: ClipboardCheck },
    { name: "Site Supervision", icon: HardHat },
    { name: "Quality Control", icon: ShieldCheck },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 md:py-32 bg-background relative overflow-hidden">
            {/* Decorative blurred background orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark mb-4">
                        Technical <span className="text-accent">Arsenal.</span>
                    </h2>
                    <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
                        Tools, software, and competencies refined over professional projects and on-site oversight.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
                    {skills.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                            className={`group relative bg-white/40 backdrop-blur-md rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-4 border ${skill.highlight ? 'border-accent/40 shadow-md ring-1 ring-accent/20' : 'border-dark/5 shadow-sm'} hover:border-accent hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] transition-all duration-300`}
                        >
                            {/* Border glow on hover */}
                            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 transform origin-left rounded-b-2xl" />

                            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-colors duration-300 ${skill.highlight ? 'bg-accent/20 text-accent group-hover:bg-accent group-hover:text-white' : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white'}`}>
                                <skill.icon size={28} />
                            </div>
                            <h3 className="text-lg font-semibold text-dark text-center">
                                {skill.name}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
