"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { portfolioData } from "~/data/portfolio";

export default function Hero() {
    // Get latest items from data
    const basicItems = portfolioData.basic;
    const standardItems = portfolioData.standard;
    const premiumItems = portfolioData.premium;

    // Latest Basic (last two)
    const latestBasic1 = basicItems[basicItems.length - 1]?.src || "/images/portfolio_examples.jpg";
    const latestBasic2 = basicItems[basicItems.length - 2]?.src || "/images/hero_promo.png";

    // Latest Standard (last one)
    const latestStandard = standardItems[standardItems.length - 1]?.src || "/images/pricing_table.png";

    // Latest Premium (last one)
    const latestPremium = premiumItems[premiumItems.length - 1]?.src || "/images/portfolio_examples.jpg";

    return (
        <section className="relative min-h-screen pt-24 pb-20 overflow-hidden">
            {/* ... Background effects ... */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-red-600/5 blur-[150px] rounded-full" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Branding & CTA */}
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="z-10 relative text-center lg:text-left"
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-4">
                            Realisasikan <br />
                            <span className="text-red-600">Kreativitas</span> <br />
                            Brand Anda <br />
                            Bersama Neez<span className="text-red-600">.</span>
                        </h1>
                        <p className="text-gray-400 text-base md:text-lg mb-8 max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed">
                            Jasa desain grafis profesional untuk poster, logo, dan konten sosial media. Cepat, berkualitas, dan harga terjangkau.
                        </p>
                        <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                            <Link href="#portfolio" className="bg-red-600 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all mb-4 sm:mb-0">
                                Lihat Karya
                            </Link>
                            <Link href="#contact" className="border border-white/20 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                                Konsultasi
                            </Link>
                        </div>
                    </m.div>

                    {/* Right: Rotated Grid Cards */}
                    <div className="relative h-[450px] sm:h-[500px] md:h-[600px] w-full max-w-[500px] mx-auto lg:max-w-none mt-10 lg:mt-0">
                        {/* Card 1 - Basic 1 */}
                        <m.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                rotate: -6,
                                y: [0, -20, 0]
                            }}
                            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.2,
                                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute top-0 left-4 lg:left-auto lg:right-[40%] w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl z-10 will-change-transform"
                        >
                            <Image
                                src={latestBasic1}
                                alt="Latest Basic 1"
                                fill
                                priority
                                sizes="(max-width: 768px) 192px, 256px"
                                className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                            />
                        </m.div>

                        {/* Card 2 - Basic 2 */}
                        <m.div
                            initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                rotate: 12,
                                y: [0, 20, 0]
                            }}
                            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.4,
                                y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute top-12 right-4 lg:right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl will-change-transform"
                        >
                            <Image
                                src={latestBasic2}
                                alt="Latest Basic 2"
                                fill
                                priority
                                sizes="(max-width: 768px) 128px, 256px"
                                className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                            />
                        </m.div>

                        {/* Card 3 - Standard 1 */}
                        <m.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                rotate: -12,
                                y: [0, -15, 0]
                            }}
                            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.6,
                                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute bottom-16 left-8 lg:left-auto lg:right-[35%] w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl will-change-transform"
                        >
                            <Image
                                src={latestStandard}
                                alt="Latest Standard"
                                fill
                                sizes="(max-width: 768px) 128px, 256px"
                                className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                            />
                        </m.div>

                        {/* Card 4 - Premium 1 */}
                        <m.div
                            initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                rotate: 6,
                                y: [0, 25, 0]
                            }}
                            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.8,
                                y: { duration: 7, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute bottom-4 right-8 lg:right-0 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl will-change-transform"
                        >
                            <Image
                                src={latestPremium}
                                alt="Latest Premium"
                                fill
                                sizes="(max-width: 768px) 160px, 256px"
                                className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                            />
                        </m.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
