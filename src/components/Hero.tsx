"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen text-white overflow-hidden pt-32 pb-20 px-6">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* Left: Typography */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10 relative"
                >
                    <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase mb-6">
                        Realisasikan <br />
                        <span className="text-red-600">Kreativitas</span> <br />
                        Brand Anda <br />
                        Bersama Neez<span className="text-red-600">.</span>
                    </h1>
                </motion.div>

                {/* Right: Rotated Grid Cards */}
                <div className="relative h-[400px] md:h-[600px] w-full block mt-10 md:mt-0">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: -6,
                            y: [0, -20, 0] // Floating effect
                        }}
                        whileHover={{ scale: 1.1, rotate: 0, zIndex: 20 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.8,
                            y: {
                                duration: 4,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut"
                            }
                        }}
                        className="absolute top-0 right-[40%] w-64 h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                    >
                        <Image
                            src="/images/portfolio_examples.jpg"
                            alt="Hero Work 1"
                            fill
                            className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: 12,
                            y: [0, 20, 0] // Floating opposite
                        }}
                        whileHover={{ scale: 1.1, rotate: 0, zIndex: 20 }}
                        transition={{
                            delay: 0.4,
                            duration: 0.8,
                            y: {
                                duration: 5,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut",
                                delay: 1
                            }
                        }}
                        className="absolute top-10 right-0 md:right-10 w-32 h-32 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                    >
                        <Image
                            src="/images/hero_promo.png"
                            alt="Hero Work 2"
                            fill
                            className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: -12,
                            y: [0, -15, 0]
                        }}
                        whileHover={{ scale: 1.1, rotate: 0, zIndex: 20 }}
                        transition={{
                            delay: 0.6,
                            duration: 0.8,
                            y: {
                                duration: 6,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut",
                                delay: 0.5
                            }
                        }}
                        className="absolute bottom-20 right-[50%] md:right-[35%] w-32 h-32 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                    >
                        <Image
                            src="/images/pricing_table.png"
                            alt="Hero Work 3"
                            fill
                            className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </motion.div>

                    {/* Card 4 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: 6,
                            y: [0, 25, 0]
                        }}
                        whileHover={{ scale: 1.1, rotate: 0, zIndex: 20 }}
                        transition={{
                            delay: 0.8,
                            duration: 0.8,
                            y: {
                                duration: 7,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut",
                                delay: 2
                            }
                        }}
                        className="absolute bottom-0 right-10 md:right-0 w-32 h-32 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                    >
                        <Image
                            src="/images/portfolio_examples.jpg"
                            alt="Hero Work 4"
                            fill
                            className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
