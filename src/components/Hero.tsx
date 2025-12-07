"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Phone, Calendar, Star, Heart, Activity, Smile } from "lucide-react";
import { useRef, useEffect } from "react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollY } = useScroll();
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth mouse values
    const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    // Parallax transforms
    const y1 = useTransform(scrollY, [0, 500], [0, 100]);
    const y2 = useTransform(scrollY, [0, 500], [0, -50]);

    // Mouse parallax for background elements
    const moveX1 = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
    const moveY1 = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
    const moveX2 = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
    const moveY2 = useTransform(smoothY, [-0.5, 0.5], [30, -30]);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set(clientX / innerWidth - 0.5);
        mouseY.set(clientY / innerHeight - 0.5);
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white"
            onMouseMove={handleMouseMove}
        >
            {/* Parallax Background Layers */}
            <motion.div style={{ y: y1, x: moveX1 }} className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
            </motion.div>

            <motion.div style={{ y: y2, x: moveX2 }} className="absolute inset-0 pointer-events-none opacity-30">
                <Activity className="absolute top-1/4 left-1/4 text-primary w-8 h-8 animate-bounce duration-[3000ms]" />
                <Heart className="absolute top-1/3 right-1/3 text-secondary w-6 h-6 animate-pulse duration-[2000ms]" />
                <Smile className="absolute bottom-1/4 left-1/3 text-accent w-10 h-10 animate-bounce duration-[4000ms]" />
            </motion.div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <a
                        href="https://www.google.com/search?q=Dr.+Gurpreet%E2%80%99s+Ultrasound+%26+X-ray+Clinic+Chandigarh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-100 shadow-sm mb-6 hover:shadow-md transition-shadow cursor-pointer"
                    >
                        <div className="flex -space-x-1">
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <span className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors">4.8 Rating (469+ Reviews)</span>
                    </a>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6">
                        Precise Ultrasound & <span className="text-primary">X-ray.</span>
                        <br />
                        Personal Care You Can <span className="text-secondary">Trust.</span>
                    </h1>

                    <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                        Women-owned • LGBTQ+ friendly • Sector 21, Chandigarh.
                        <br />
                        Experience accurate diagnostics with a calm, caring touch.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="tel:09417044888"
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
                        >
                            <Calendar size={20} />
                            Book Appointment
                        </a>
                        <a
                            href="tel:09417044888"
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-foreground border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition-all hover:border-gray-300"
                        >
                            <Phone size={20} />
                            Call Now
                        </a>
                    </div>
                </motion.div>

                {/* Visuals with 3D Tilt */}
                <TiltImage />
            </div>
        </section>
    );
}

function TiltImage() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl shadow-blue-100/50 border border-white/50 backdrop-blur-sm"
            >
                {/* Placeholder for Illustration */}
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl flex items-center justify-center overflow-hidden relative transform-style-3d">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-90 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent" />

                    {/* Floating Elements inside the card for depth */}
                    <motion.div
                        style={{ z: 30 }}
                        className="absolute top-10 right-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full border border-white/30"
                    />
                </div>

                {/* Floating Badge */}
                <motion.div
                    style={{ z: 50, x: -20, y: 20 }}
                    animate={{ y: [20, 10, 20] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-3"
                >
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <Activity size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground font-medium">Report Time</p>
                        <p className="text-sm font-bold text-foreground">Fast & Accurate</p>
                    </div>
                </motion.div>
            </motion.div>

            {/* Decorative Blob Behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10 opacity-60" />
        </motion.div>
    );
}
