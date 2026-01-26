"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

// Dummy Data for 3 Tiers
const portfolioData = {
    basic: [
        { id: 1, src: "/images/portfolio_examples.jpg", title: "Social Media Post" },
        { id: 2, src: "/images/hero_promo.png", title: "Event Poster" },
        { id: 3, src: "/images/pricing_table.png", title: "Simple Banner" },
    ],
    standard: [
        { id: 4, src: "/images/portfolio_examples.jpg", title: "Campaign Series" },
        { id: 5, src: "/images/hero_promo.png", title: "Brand Identity" },
        { id: 6, src: "/images/pricing_table.png", title: "Complex Manipulation" },
    ],
    premium: [
        { id: 7, src: "/images/portfolio_examples.jpg", title: "Full Branding" },
        { id: 8, src: "/images/hero_promo.png", title: "Commercial Ad" },
        { id: 9, src: "/images/pricing_table.png", title: "3D Composite" },
    ],
};

const VISIBLE_COUNT = 4;
const CARD_WIDTH = 260;
const GAP = 20;
const STACK_OFFSET = 100; // where the visible row starts

function CardStack({ items, title, subtitle }: { items: any[], title: string, subtitle: string }) {
    const [index, setIndex] = useState(0);

    const nextCard = () => {
        if (index < items.length - 1) {
            setIndex((prev) => prev + 1);
        } else {
            setIndex(0);
        }
    };

    const prevCard = () => {
        if (index > 0) {
            setIndex((prev) => prev - 1);
        }
    };

    return (
        <div className="w-full grid lg:grid-cols-[300px_1fr] gap-4 items-center mb-32 last:mb-0">
            {/* Text Side */}
            <div className="order-1">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-red-600 font-bold tracking-widest uppercase mb-2 text-sm">{subtitle}</h3>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase mb-6">
                        {title}
                    </h2>
                    <p className="text-gray-400 max-w-xs mb-8 leading-relaxed text-sm">
                        Koleksi desain {title.toLowerCase()} untuk brand Anda.
                    </p>
                    <div className="hidden md:flex gap-4">
                        <button
                            onClick={prevCard}
                            disabled={index === 0}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"
                        >
                            &lt;
                        </button>
                        <button
                            onClick={nextCard}
                            className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
                        >
                            &gt;
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Stacked Cards Area */}
            <div className="order-2 h-[450px] relative overflow-hidden flex items-center">
                {items.map((item, i) => {
                    // Calculate state relative to current index
                    const isPast = i < index;
                    const isVisible = i >= index && i < index + VISIBLE_COUNT;
                    const isFuture = i >= index + VISIBLE_COUNT;

                    // Position in the visible row (0, 1, 2, 3...)
                    const rowPosition = i - index;

                    return (
                        <motion.div
                            key={`${item.id}-${i}`}
                            className="absolute bg-zinc-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl origin-bottom-left"
                            style={{
                                width: CARD_WIDTH,
                                height: CARD_WIDTH * 1.4, // standard portrait ratio
                            }}
                            initial={false}
                            animate={{
                                x: isPast
                                    ? i * 8 // Stacked tightly on left
                                    : isVisible
                                        ? STACK_OFFSET + (rowPosition * (CARD_WIDTH + GAP)) // Spread out
                                        : 1200, // Off screen
                                y: isPast ? 0 : 0,
                                scale: isPast ? 0.9 : 1,
                                opacity: isPast ? 1 : isVisible ? 1 : 0,
                                zIndex: isPast ? i : 100 - rowPosition, // Past: natural stack. Visible: front first.
                                rotate: isPast ? -5 + (i * 2) : 0,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 220,
                                damping: 25,
                                mass: 0.8
                            }}
                            drag={isVisible && rowPosition === 0 ? "x" : false} // Only allow dragging the first visible card
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(e, { offset }) => {
                                if (offset.x < -50) nextCard();
                                if (offset.x > 50) prevCard();
                            }}
                        >
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className="object-cover pointer-events-none"
                            />
                            <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded bg-black/50 backdrop-blur-md text-white border border-white/10 uppercase`}>
                                    {title}
                                </span>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                                <p className="text-white font-bold uppercase tracking-widest text-sm">{item.title}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

export default function Portfolio() {
    // Multiply items to simulate enough content for scrolling
    const multiply = (arr: any[]) => [...arr, ...arr, ...arr, ...arr];

    return (
        <section id="portfolio" className="py-32 px-6 overflow-hidden">
            <div className="container mx-auto">
                <CardStack
                    items={multiply(portfolioData.basic)}
                    title="Basic"
                    subtitle="Simple & Clean"
                />
                <CardStack
                    items={multiply(portfolioData.standard)}
                    title="Standard"
                    subtitle="Detailed & Professional"
                />
                <CardStack
                    items={multiply(portfolioData.premium)}
                    title="Premium"
                    subtitle="High-End & Complex"
                />
            </div>
        </section>
    );
}
