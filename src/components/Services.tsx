"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Baby, Activity, Scan, FileHeart, Stethoscope } from "lucide-react";
import { MouseEvent } from "react";

const services = [
    {
        title: "General Ultrasound",
        description: "High-resolution imaging for abdomen, pelvis, and soft tissues.",
        icon: Activity,
        time: "15-20 mins",
    },
    {
        title: "Pregnancy / Obstetric",
        description: "Detailed growth scans, anomaly scans, and fetal wellbeing checks.",
        icon: Baby,
        time: "20-30 mins",
    },
    {
        title: "Abdominal & Pelvic",
        description: "Diagnostic scans for liver, kidneys, gallbladder, and reproductive organs.",
        icon: Scan,
        time: "15 mins",
    },
    {
        title: "Doppler Studies",
        description: "Blood flow analysis for pregnancy and vascular conditions.",
        icon: FileHeart,
        time: "20-30 mins",
    },
    {
        title: "Digital X-ray",
        description: "Quick and clear digital radiography with minimal radiation exposure.",
        icon: Stethoscope, // Placeholder icon
        time: "10 mins",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-slate-50 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Comprehensive diagnostic imaging with state-of-the-art technology.
                        <br />
                        Dr. Gurpreet personally explains every report.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <TiltCard key={index} index={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function TiltCard({ index, service }: { index: number; service: any }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        x.set(clientX - left);
        y.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            onMouseMove={handleMouseMove}
            className="group relative rounded-2xl border border-gray-100 bg-white px-8 py-8 shadow-sm transition-shadow hover:shadow-xl"
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                          650px circle at ${mouseX}px ${mouseY}px,
                          rgba(14, 165, 233, 0.15),
                          transparent 80%
                        )
                      `,
                }}
            />

            <div className="relative z-10">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {service.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <span className="text-xs font-medium text-slate-400">Est. Time: {service.time}</span>
                    <span className="text-xs font-bold text-secondary">Doctor explains report</span>
                </div>
            </div>
        </motion.div>
    );
}
