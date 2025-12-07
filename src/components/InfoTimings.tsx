"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MapPin, Clock, Phone, Heart } from "lucide-react";
import { useRef, MouseEvent } from "react";

export default function InfoTimings() {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Visit Us</h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            Conveniently located in Sector 21, Chandigarh. We are open 6 days a week.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground">Address</h3>
                                <p className="text-muted-foreground">House No. 3310, Sector 21 D,<br />Chandigarh – 160022</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm shrink-0">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground">Timings</h3>
                                <p className="text-muted-foreground">Mon - Sat: 9:30 AM – 7:30 PM<br />Sunday: Closed</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-accent shadow-sm shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground">Contact</h3>
                                <a href="tel:09417044888" className="text-lg font-bold text-primary hover:underline">094170 44888</a>
                            </div>
                        </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-medium">
                        <Heart size={16} className="fill-pink-600" />
                        Women-owned • LGBTQ+ Friendly
                    </div>
                </div>

                {/* Map Card with Tilt */}
                <MapCard />
            </div>
        </section>
    );
}

function MapCard() {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = ref.current!.getBoundingClientRect();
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
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="h-[400px] w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 relative"
        >
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.366789445864!2d76.7836!3d30.7088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fec9c3c3c3c3c%3A0x3c3c3c3c3c3c3c3c!2sSector%2021%2C%20Chandigarh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                className="absolute inset-0"
            />
            <div className="absolute inset-0 pointer-events-none border-[12px] border-white/50 rounded-3xl" />
        </motion.div>
    );
}
