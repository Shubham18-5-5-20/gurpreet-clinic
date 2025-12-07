"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How long will my scan take?",
        answer: "Most ultrasound scans take between 15 to 30 minutes. X-rays are even faster, usually completed within 10 minutes.",
    },
    {
        question: "Is there a long waiting time?",
        answer: "We pride ourselves on minimal waiting times. We recommend booking an appointment to ensure you are seen promptly.",
    },
    {
        question: "Do I need a referral?",
        answer: "While a doctor's referral is helpful for specific diagnostics, you can also book a consultation directly with us.",
    },
    {
        question: "Will the doctor explain my report?",
        answer: "Absolutely. Dr. Gurpreet personally reviews and explains every report to ensure you understand your diagnosis clearly.",
    },
];

export default function FAQ() {
    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground">Common queries about our services.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} faq={faq} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function FAQItem({ faq }: { faq: { question: string; answer: string } }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-gray-100 rounded-2xl overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
            >
                <span className="font-bold text-foreground text-lg">{faq.question}</span>
                <div className={`p-2 rounded-full ${isOpen ? "bg-primary text-white" : "bg-white text-primary shadow-sm"}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="p-6 pt-0 bg-slate-50 text-muted-foreground leading-relaxed border-t border-gray-100">
                            {faq.answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
