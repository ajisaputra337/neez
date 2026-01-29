"use client";

import { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            if (isOpen) setIsOpen(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isOpen]);

    const navLinks = [
        { name: "Portfolio", href: "#portfolio" },
        { name: "Package", href: "#pricing" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-[9999] p-6 flex justify-center pointer-events-none">
            {/* Desktop Navbar Pill */}
            <m.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`pointer-events-auto flex items-center gap-8 px-6 py-3 rounded-2xl border transition-all duration-300 ${scrolled
                    ? "bg-black/80 backdrop-blur-md border-white/10 shadow-2xl"
                    : "bg-black/50 backdrop-blur-sm border-white/5"
                    }`}
            >
                <Link href="/" className="text-2xl font-black italic tracking-tighter text-white mr-4">
                    NEEZ<span className="text-red-600">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-red-600 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#order"
                        className="bg-red-600 text-white px-6 py-2 rounded-lg font-black uppercase text-sm tracking-widest hover:bg-white hover:text-black transition-all"
                    >
                        Order
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white hover:text-red-600 transition-colors"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </m.div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <m.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl pointer-events-auto p-10"
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-10 right-10 text-white hover:text-red-600 transition-colors"
                        >
                            <X size={32} />
                        </button>

                        <div className="flex flex-col items-center gap-8 text-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-4xl font-black uppercase tracking-tighter text-white hover:text-red-600 transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="#order"
                                onClick={() => setIsOpen(false)}
                                className="mt-4 bg-red-600 text-white px-10 py-5 rounded-2xl font-black uppercase text-xl tracking-widest hover:bg-white hover:text-black transition-all"
                            >
                                Order Now
                            </Link>
                        </div>
                    </m.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
