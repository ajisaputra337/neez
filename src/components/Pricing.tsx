"use client";

import { Check } from "lucide-react";
import { m } from "framer-motion";

const plans = [
    {
        name: "Basic / Simple",
        originalPrice: "100",
        price: "50K",
        period: "/ Single Poster",
        bundleOriginalPrice: "150",
        bundlePrice: "100K",
        bundlePeriod: "/ 5 Slide Poster",
        description: "Cocok untuk desain personal yang simpel dan cepat.",
        features: ["Single Poster Design", "Standard Resolution", "1 Revision", "24h Delivery"],
        highlight: false,
    },
    {
        name: "Standard",
        originalPrice: "250",
        price: "150K",
        period: "/ Single Poster",
        bundleOriginalPrice: "300",
        bundlePrice: "200K",
        bundlePeriod: "/ 5 Slide Poster",
        description: "Desain lebih detail untuk kebutuhan promosi brand.",
        features: ["High Quality Design", "Source File (PSD/AI)", "3 Revisions", "2-3 Days Delivery"],
        highlight: true,
    },
    {
        name: "Premium",
        originalPrice: "350",
        price: "250K",
        period: "/ Single Poster",
        bundleOriginalPrice: "500",
        bundlePrice: "400K",
        bundlePeriod: "/ 5 Slide Poster",
        description: "Hasil maksimal dengan tingkat kerumitan tinggi.",
        features: ["Ultra High Quality", "Commercial Use License", "Unlimited Revisions", "Priority Support"],
        highlight: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-red-600 font-bold tracking-widest uppercase mb-4 text-sm">Pricing Plans</h2>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-12 md:mb-16 uppercase tracking-tighter">Pilih Paket Sesuai Kebutuhanmu</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {plans.map((plan, index) => (
                        <m.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative p-6 md:p-8 rounded-3xl border will-change-transform ${plan.highlight
                                ? "bg-white text-black border-red-600 md:scale-105 z-10"
                                : "bg-black text-white border-white/10"
                                }`}
                        >
                            {plan.highlight && (
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                                    MOST POPULAR
                                </span>
                            )}
                            <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{plan.name}</h4>
                            <div className="mb-4 flex flex-col items-center">
                                <div className="flex items-center gap-2">
                                    <span className={`text-xl line-through opacity-50 font-bold ${plan.highlight ? "text-red-600" : "text-gray-400"}`}>
                                        {plan.originalPrice}
                                    </span>
                                    <span className="text-4xl font-black">{plan.price}</span>
                                    <span className={`text-sm ${plan.highlight ? "text-gray-600" : "text-gray-400"}`}>
                                        {plan.period}
                                    </span>
                                </div>
                            </div>
                            <p className={`text-sm mb-8 ${plan.highlight ? "text-gray-600" : "text-gray-400"}`}>
                                {plan.description}
                            </p>

                            <ul className="space-y-4 mb-8 text-left">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                                        <Check size={18} className={plan.highlight ? "text-red-600" : "text-red-500"} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className={`p-4 rounded-2xl mb-8 ${plan.highlight ? "bg-red-50 border border-red-100" : "bg-white/5 border border-white/5"}`}>
                                <p className="text-xs uppercase font-bold tracking-widest text-red-600 mb-1">Bundle Offer</p>
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-sm line-through opacity-50 font-bold">{plan.bundleOriginalPrice}</span>
                                    <span className="font-bold">{plan.bundlePrice}</span>
                                    <span className="text-xs opacity-70">{plan.bundlePeriod}</span>
                                </div>
                            </div>

                            <m.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${plan.highlight
                                    ? "bg-red-600 text-white hover:bg-black"
                                    : "bg-white text-black hover:bg-red-600 hover:text-white"
                                    }`}
                            >
                                Pilih Paket
                            </m.button>
                        </m.div>
                    ))}
                </div>

                <p className="mt-16 text-[10px] md:text-xs text-gray-500 uppercase font-medium leading-relaxed max-w-2xl mx-auto">
                    * JIKA STYLE DESIGN YG DI HARAPAN ATAU RESULT SAAT HASIL JADI DI LUAR STYLE YG TERTERA DAN DI SEDIA KAN MAKA AKAN DI KENAKAN BIAYA LAGI
                </p>
            </div>
        </section>
    );
}
