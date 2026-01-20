"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const portfolioItems = [
    { id: 1, category: "Basic", title: "Social Media Post", src: "/images/portfolio_examples.jpg" },
    { id: 2, category: "Standard", title: "Marketing Banner", src: "/images/portfolio_examples.jpg" },
    { id: 3, category: "Premium", title: "Full Brand Identity", src: "/images/portfolio_examples.jpg" },
    // In a real scenario, we'd have individual images. Using the same one for now as a placeholder.
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-red-600 font-bold tracking-widest uppercase mb-4 text-sm">Our Works</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                            KREATIVITAS TANPA BATAS <br />
                            <span className="text-gray-500 underline decoration-red-600">UNTUK ANDA</span>
                        </h3>
                    </div>
                    <p className="text-gray-400 max-w-sm">
                        Kumpulan hasil karya terbaik kami yang mencakup berbagai kategori desain poster dan logo.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-900 cursor-pointer"
                        >
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-red-500 font-bold text-xs uppercase tracking-widest mb-2">{item.category}</span>
                                <h4 className="text-white text-2xl font-bold">{item.title}</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Full Image Display from Asset */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
                >
                    <Image
                        src="/images/portfolio_examples.jpg"
                        alt="All Portfolio"
                        width={1200}
                        height={800}
                        className="w-full h-auto object-cover"
                    />
                </motion.div>
            </div>
        </section>
    );
}
