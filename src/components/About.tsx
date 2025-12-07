"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                {/* Left Column: Text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">About the Doctor</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                        Dr. Gurpreet Kaur
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        An experienced radiologist known for her accurate diagnosis and calm, friendly demeanor. Dr. Gurpreet believes in explaining everything clearly and giving time to each patient, ensuring a comfortable experience for everyone.
                    </p>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        We take special care of elderly patients and pregnant women, prioritizing their comfort and minimizing waiting times.
                    </p>

                    <div className="flex flex-col gap-3">
                        {["Clean & Hygienic Environment", "Minimal Waiting Time", "Budget Friendly", "Women-owned & LGBTQ+ Friendly"].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-foreground font-medium">
                                <CheckCircle2 className="text-accent" size={20} />
                                {item}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Column: Floating Card */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl border border-blue-100 shadow-2xl relative z-10"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <Star size={32} className="fill-primary" />
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-foreground">4.8</div>
                                <div className="text-sm text-muted-foreground">Average Rating</div>
                            </div>
                        </div>
                        <p className="text-lg font-medium text-foreground mb-2">"Best ultrasound experience in Chandigarh."</p>
                        <p className="text-muted-foreground italic">— Based on 469+ Google Reviews</p>

                        <div className="mt-8 flex flex-wrap gap-2">
                            {["Kind Staff", "Accurate Reports", "Peaceful"].map((tag, i) => (
                                <span key={i} className="px-3 py-1 bg-white rounded-full text-xs font-medium text-muted-foreground border border-gray-100 shadow-sm">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl -z-10" />
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl -z-10" />
                </motion.div>
            </div>
        </section>
    );
}
