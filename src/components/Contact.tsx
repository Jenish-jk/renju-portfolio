"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Download, ArrowUpRight } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 md:py-32 bg-background relative selection:bg-accent/20">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center"
                >
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-dark mb-8 leading-tight">
                        Let&apos;s Build Something <br className="hidden md:block" />
                        <span className="text-accent">Strong Together.</span>
                    </h2>

                    <p className="text-xl text-foreground/60 max-w-2xl mx-auto mb-16 font-light">
                        Available for new opportunities in project management and site supervision.
                        Reach out to discuss how my engineering expertise can contribute to your next development.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 w-full max-w-2xl mx-auto">
                        <a
                            href="mailto:renjurenju600@gmail.com"
                            className="group flex flex-col items-center gap-3 p-8 bg-white rounded-3xl w-full border border-dark/5 hover:border-accent/20 hover:shadow-[0_20px_40px_rgba(37,99,235,0.06)] transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-accent/5 rounded-full flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                                <Mail size={24} />
                            </div>
                            <span className="text-lg font-medium text-dark">renjurenju600@gmail.com</span>
                        </a>

                        <a
                            href="tel:+916385444662"
                            className="group flex flex-col items-center gap-3 p-8 bg-white rounded-3xl w-full border border-dark/5 hover:border-accent/20 hover:shadow-[0_20px_40px_rgba(37,99,235,0.06)] transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-accent/5 rounded-full flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                                <Phone size={24} />
                            </div>
                            <span className="text-lg font-medium text-dark">+91 63854 44662</span>
                        </a>
                    </div>

                    <a
                        href="/Renju_R_Resume.pdf"
                        download
                        className="group flex items-center justify-center gap-3 bg-dark hover:bg-black text-white px-10 py-5 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                    >
                        <Download size={24} className="group-hover:translate-y-0.5 transition-transform" />
                        Download Detailed Resume
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
