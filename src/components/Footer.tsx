"use client";

import { Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 bg-slate-900 text-slate-300 border-t border-slate-800">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-bold text-white mb-2">Dr. Gurpreet’s Clinic</h3>
                        <p className="text-sm text-slate-400">Precise Imaging, Personal Care.</p>
                    </div>

                    <div className="flex gap-8 text-sm font-medium">
                        <a href="#hero" className="hover:text-white transition-colors">Home</a>
                        <a href="#services" className="hover:text-white transition-colors">Services</a>
                        <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Dr. Gurpreet’s Clinic. All rights reserved.</p>
                    <div className="flex items-center gap-2">
                        <span>Women-owned</span>
                        <span>•</span>
                        <span>LGBTQ+ Friendly</span>
                        <Heart size={12} className="fill-pink-500 text-pink-500" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
