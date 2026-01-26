"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen bg-black text-white overflow-hidden pt-32 pb-20 px-6">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* Left: Typography */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10 relative"
                >
                    <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase">
                        Realisasikan <br />
                        <span className="text-red-600">Kreativitas</span> <br />
                        Brand Anda <br />
                        Bersama Neez<span className="text-red-600">.</span>
                    </h1>
                </motion.div>

                {/* Right: Rotated Grid Cards */}
                <div className="relative h-[600px] w-full hidden md:block">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                        animate={{ opacity: 1, scale: 1, rotate: -6 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="absolute top-0 right-[40%] w-64 h-64 bg-white/10 rounded-3xl"
                    />

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
                        animate={{ opacity: 1, scale: 1, rotate: 12 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-3xl"
                    />

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
                        animate={{ opacity: 1, scale: 1, rotate: -12 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="absolute bottom-20 right-[35%] w-64 h-64 bg-white/10 rounded-3xl"
                    />

                    {/* Card 4 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
                        animate={{ opacity: 1, scale: 1, rotate: 6 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-3xl"
                    />
                </div>
            </div>
        </section>
    );
}
