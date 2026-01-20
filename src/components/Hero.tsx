"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero_promo.png"
                    alt="Neez Design Portfolio Background"
                    fill
                    className="object-cover opacity-20 filter blur-[2px]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-red-500 font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
                        Professional Poster & Logo Design
                    </h2>
                    <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight leading-none">
                        BUTUH JASA DESIGN <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">
                            UNTUK BRAND ANDA?
                        </span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10">
                        Ayo realisasikan kreativitas brand anda dengan Neez.
                        Harga terjangkau dengan hasil yang memuaskan dan profesional.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#portfolio"
                            className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors w-full sm:w-auto"
                        >
                            Lihat Portfolio
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 backdrop-blur-sm transition-colors w-full sm:w-auto border border-white/20"
                        >
                            Hubungi Sekarang
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Social proof/Floating elements could go here */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-white/30 text-xs uppercase tracking-widest">Scroll Down</span>
                <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
            </motion.div>
        </section>
    );
}
