import * as React from "react"
import Image from "next/image"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "~/components/ui/carousel"

const portfolioItems = [
    { id: 1, src: "/images/portfolio_examples.jpg" },
    { id: 2, src: "/images/portfolio_examples.jpg" },
    { id: 3, src: "/images/portfolio_examples.jpg" },
    { id: 4, src: "/images/portfolio_examples.jpg" },
    { id: 5, src: "/images/portfolio_examples.jpg" },
]

export default function Portfolio() {
    return (
        <section id="portfolio" className="bg-black py-20 px-6">
            <div className="container mx-auto">

                {/* Header */}
                <div className="flex justify-between items-end mb-8 border-b border-gray-800 pb-4">
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
                        Basic
                    </h2>
                    <div className="hidden md:block text-right">
                        <span className="text-red-600 font-bold tracking-widest text-sm animate-pulse">
                            SLIDE FOR MORE &gt;&gt;
                        </span>
                    </div>
                </div>

                {/* Carousel */}
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {portfolioItems.map((item) => (
                            <CarouselItem key={item.id} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                                <div className="aspect-square relative bg-white/10 rounded-3xl overflow-hidden hover:opacity-80 transition-opacity cursor-pointer border border-white/5">
                                    {/* Placeholder content or real image */}
                                    <Image
                                        src={item.src}
                                        alt={`Portfolio ${item.id}`}
                                        fill
                                        className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="flex justify-end gap-2 mt-6">
                        <CarouselPrevious className="static translate-y-0 bg-transparent text-white border-white/20 hover:bg-white/10" />
                        <CarouselNext className="static translate-y-0 bg-transparent text-white border-white/20 hover:bg-white/10" />
                    </div>
                </Carousel>
            </div>
        </section>
    )
}
