"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Sparkles, HeartHandshake } from "lucide-react";

const features = [
    {
        title: "Accurate & Clear Diagnosis",
        description: "Doctor explains everything clearly.",
        icon: ShieldCheck,
    },
    {
        title: "Minimal Waiting Time",
        description: "Smooth process, report in 10 mins.",
        icon: Clock,
    },
    {
        title: "Hygienic Environment",
        description: "Clean, comfortable, and safe.",
        icon: Sparkles,
    },
    {
        title: "Supportive Staff",
        description: "Kind, patient, and reassuring.",
        icon: HeartHandshake,
    },
];

export default function WhyUs() {
    return (
        <section id="why-us" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Patients Trust Us</h2>
                    <p className="text-muted-foreground">Consistent 4.8-star care for years.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scaleY: 0 }}
                            whileInView={{ opacity: 1, scaleY: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="origin-top bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-primary/30 transition-colors"
                        >
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm mb-4">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
