"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "Portfolio", href: "#portfolio" },
    { name: "Package", href: "#pricing" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    return (
        <nav className="fixed top-0 z-[999] w-full p-6 flex justify-between items-start pointer-events-none bg-black/90 backdrop-blur-md border-b border-white/5">
            {/* Logo - Pointer events allowed */}
            <Link href="/" className="text-5xl font-black tracking-tighter text-white pointer-events-auto">
                NEEZ<span className="text-red-600">.</span>
            </Link>

            {/* Red Pill Container - Pointer events allowed */}
            <div className="bg-red-600 rounded-bl-3xl px-8 py-3 flex items-center gap-8 pointer-events-auto shadow-lg shadow-red-900/20">
                <div className="hidden md:flex space-x-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-white font-bold uppercase tracking-wide text-sm hover:text-black transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
                <Link
                    href="#contact"
                    className="bg-black text-red-600 px-6 py-2 rounded-lg font-black uppercase tracking-widest hover:bg-white transition-colors"
                >
                    Order
                </Link>
            </div>
        </nav>
    );
}
