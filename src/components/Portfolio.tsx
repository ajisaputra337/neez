"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";

import { portfolioData } from "~/data/portfolio";

const VISIBLE_COUNT = 4;
const CARD_WIDTH = 260;
const GAP = 20;
const STACK_OFFSET = 100; // where the visible row starts

import { X } from "lucide-react";

function CardStack({ items, title, subtitle, onImageClick }: {
    items: any[],
    title: string,
    subtitle: string,
    onImageClick: (item: any) => void
}) {
    const [index, setIndex] = useState(0);
    const [cardWidth, setCardWidth] = useState(260);
    const [stackOffset, setStackOffset] = useState(100);

    useEffect(() => {
        const updateDimensions = () => {
            if (window.innerWidth < 640) setCardWidth(180);
            else if (window.innerWidth < 1024) setCardWidth(220);
            else setCardWidth(260);

            if (window.innerWidth < 768) setStackOffset(20);
            else setStackOffset(100);
        };
        updateDimensions();
        window.addEventListener("resize", updateDimensions);
        return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    const nextCard = () => {
        if (index < items.length - 1) {
            setIndex((prev) => prev + 1);
        }
    };

    const prevCard = () => {
        if (index > 0) {
            setIndex((prev) => prev - 1);
        }
    };

    const [visibleCount, setVisibleCount] = useState(4);
    const GAP = 20;

    useEffect(() => {
        const updateVisibleCount = () => {
            if (window.innerWidth < 768) setVisibleCount(2); // Fewer cards on mobile for performance
            else setVisibleCount(4);
        };
        updateVisibleCount();
        window.addEventListener("resize", updateVisibleCount);
        return () => window.removeEventListener("resize", updateVisibleCount);
    }, []);

    return (
        <div className="w-full grid lg:grid-cols-[300px_1fr] gap-8 md:gap-4 items-center mb-32 last:mb-0">
            {/* Text Side */}
            <div className="order-1 text-center lg:text-left">
                <m.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-red-600 font-bold tracking-widest uppercase mb-2 text-sm">{subtitle}</h3>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase mb-6">
                        {title}
                    </h2>
                    <p className="text-gray-400 max-w-xs mx-auto lg:mx-0 mb-8 leading-relaxed text-sm">
                        Koleksi desain {title.toLowerCase()} untuk brand Anda.
                    </p>
                    <div className="flex gap-4 mt-8 justify-center lg:justify-start">
                        <m.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={prevCard}
                            disabled={index === 0}
                            className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-colors disabled:opacity-20 flex items-center justify-center"
                        >
                            <ChevronLeft size={24} />
                        </m.button>
                        <m.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={nextCard}
                            disabled={index === items.length - 1}
                            className="p-4 rounded-full bg-red-600 text-white hover:bg-white hover:text-black transition-colors disabled:opacity-20 flex items-center justify-center"
                        >
                            <ChevronRight size={24} />
                        </m.button>
                    </div>
                </m.div>
            </div>

            {/* Stacked Cards Area */}
            <div className="order-2 h-[350px] sm:h-[450px] relative overflow-hidden flex items-center">
                {items.map((item, i) => {
                    // Calculate state relative to current index
                    const isPast = i < index;
                    const isVisible = i >= index && i < index + visibleCount;

                    if (!isPast && !isVisible) return null;

                    // Position in the visible row (0, 1, 2, 3...)
                    const rowPosition = i - index;

                    return (
                        <m.div
                            key={`${title}-${i}`}
                            className="absolute bg-zinc-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl origin-bottom-left will-change-transform group"
                            style={{
                                width: cardWidth,
                                height: cardWidth * 1.4, // standard portrait ratio
                            }}
                            initial={{ x: 1200, opacity: 0 }}
                            animate={{
                                x: isPast
                                    ? i * 8 // Stacked tightly on left
                                    : isVisible
                                        ? stackOffset + (rowPosition * (cardWidth + GAP)) // Spread out
                                        : 1200, // Off screen (though we don't render this if not visible)
                                y: isPast ? 0 : 0,
                                scale: isPast ? 0.9 : 1,
                                opacity: isPast ? 1 : isVisible ? 1 : 0,
                                zIndex: isPast ? 10 + i : 50 - rowPosition, // Lower z-index range
                                rotate: isPast ? -5 + (i * 2) : 0,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 30,
                                mass: 1
                            }}
                            drag={isVisible && rowPosition === 0 ? "x" : false} // Only allow dragging the first visible card
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(_e, info) => {
                                if (info.offset.x < -50) nextCard();
                                if (info.offset.x > 50) prevCard();
                            }}
                            onClick={() => onImageClick(item)}
                        >
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 260px"
                                className="object-cover pointer-events-none"
                            />
                            {/* Category Badge - Hidden by default */}
                            <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded bg-black/50 backdrop-blur-md text-white border border-white/10 uppercase`}>
                                    {title}
                                </span>
                            </div>
                            {/* Title Overlay - Hidden by default */}
                            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-white font-bold uppercase tracking-widest text-[10px] sm:text-sm">{item.title}</p>
                            </div>
                        </m.div>
                    );
                })}
            </div>
        </div>
    );
}

export default function Portfolio() {
    const [selectedImage, setSelectedImage] = useState<any>(null);

    return (
        <section id="portfolio" className="py-32 px-6 overflow-hidden">
            <div className="container mx-auto">
                {/* Section Header */}
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
                        OUR PROJECTS
                    </h3>
                </m.div>

                <CardStack
                    items={portfolioData.basic}
                    title="Basic"
                    subtitle="Simple & Clean"
                    onImageClick={setSelectedImage}
                />
                <CardStack
                    items={portfolioData.standard}
                    title="Standard"
                    subtitle="Detailed & Professional"
                    onImageClick={setSelectedImage}
                />
                <CardStack
                    items={portfolioData.premium}
                    title="Premium"
                    subtitle="High-End & Complex"
                    onImageClick={setSelectedImage}
                />
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
                    >
                        <m.button
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="absolute top-6 right-6 p-3 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors z-50 backdrop-blur-md border border-white/10"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(null);
                            }}
                        >
                            <X size={32} />
                        </m.button>

                        <m.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="flex flex-col items-center w-full max-w-5xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full aspect-[3/4] max-h-[80vh]">
                                <Image
                                    src={selectedImage.src}
                                    alt={selectedImage.title}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                            {/* Title below photo */}
                            <div className="mt-6 px-4">
                                <h4 className="text-white font-black text-2xl md:text-4xl uppercase tracking-tighter text-center">{selectedImage.title}</h4>
                            </div>
                        </m.div>
                    </m.div>
                )}
            </AnimatePresence>
        </section>
    );
}
