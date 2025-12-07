"use client";

import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function MobileStickyBar() {
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] p-4 md:hidden flex gap-4"
        >
            <a
                href="tel:09417044888"
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-transform"
            >
                <Phone size={20} />
                Call Now
            </a>
            <a
                href="https://wa.me/919417044888"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold shadow-lg shadow-[#25D366]/20 active:scale-95 transition-transform"
            >
                <MessageCircle size={20} />
                WhatsApp
            </a>
        </motion.div>
    );
}
