"use client";

import { motion } from "framer-motion";
import { Phone, UserCheck, Activity, FileCheck } from "lucide-react";

const steps = [
    {
        title: "Book Appointment",
        description: "Call or book online.",
        icon: Phone,
    },
    {
        title: "Short Check-in",
        description: "Minimal waiting time.",
        icon: UserCheck,
    },
    {
        title: "Gentle Scan",
        description: "Performed & explained by Doctor.",
        icon: Activity,
    },
    {
        title: "Fast Report",
        description: "Accurate results in ~10 mins.",
        icon: FileCheck,
    },
];

export default function ExperienceFlow() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Your Experience</h2>
                    <p className="text-muted-foreground">Simple, fast, and caring process.</p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0" />
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        viewport={{ once: true }}
                        className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-primary origin-left -translate-y-1/2 z-0"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center hover:border-primary/30 transition-colors"
                            >
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-primary mb-4 border-4 border-white shadow-sm">
                                    <step.icon size={28} />
                                </div>
                                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                                <p className="text-sm text-muted-foreground">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
