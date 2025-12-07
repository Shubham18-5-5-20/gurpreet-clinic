"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useRef } from "react";

const testimonials = [
    {
        text: "Very comfortable environment, clean and hygienic too. Overall had a great experience.",
        author: "Priya Sharma",
        tag: "Ultrasound",
    },
    {
        text: "Her calm presence, professionalism, and kindness have always made the experience comfortable.",
        author: "Anjali Verma",
        tag: "Pregnancy Scan",
    },
    {
        text: "Minimal waiting time – got my report in 10 minutes. Best ultrasound report, very reasonable pricing.",
        author: "Rahul Gupta",
        tag: "Abdominal Scan",
    },
    {
        text: "Dr. Gurpreet is very polite and explains the problem very nicely. Highly recommended.",
        author: "Meera Singh",
        tag: "X-ray",
    },
];

export default function Testimonials() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

    return (
        <section ref={ref} id="reviews" className="py-20 bg-slate-50 overflow-hidden relative">
            {/* Parallax Background Stripe */}
            <motion.div style={{ x }} className="absolute top-1/2 left-0 w-[120%] h-64 bg-gradient-to-r from-blue-50 to-purple-50 -translate-y-1/2 -z-10 rotate-3" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center mb-12">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-100 mb-6"
                    >
                        <div className="flex -space-x-1">
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <span className="text-sm font-bold text-foreground">4.8 • 469+ Reviews</span>
                    </motion.div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center">What Patients Say</h2>
                </div>

                {/* Carousel */}
                <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-hide">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="min-w-[300px] md:min-w-[400px] bg-white p-8 rounded-2xl shadow-sm border border-gray-100 snap-center flex flex-col"
                        >
                            <Quote className="text-primary/20 mb-4" size={32} />
                            <p className="text-lg text-muted-foreground mb-6 flex-grow leading-relaxed">"{testimonial.text}"</p>
                            <div className="flex items-center justify-between mt-auto">
                                <div>
                                    <p className="font-bold text-foreground">{testimonial.author}</p>
                                    <p className="text-xs text-primary font-medium">{testimonial.tag}</p>
                                </div>
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((_, i) => (
                                        <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
