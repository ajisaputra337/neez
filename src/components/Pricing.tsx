"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
    {
        name: "Basic / Simple",
        price: "50K",
        period: "/ Single Poster",
        description: "Cocok untuk desain personal yang simpel dan cepat.",
        features: ["Single Poster Design", "Standard Resolution", "1 Revision", "24h Delivery"],
        highlight: false,
        extra: "100K / 5 Slide Poster"
    },
    {
        name: "Standard",
        price: "150K",
        period: "/ Single Poster",
        description: "Desain lebih detail untuk kebutuhan promosi brand.",
        features: ["High Quality Design", "Source File (PSD/AI)", "3 Revisions", "2-3 Days Delivery"],
        highlight: true,
        extra: "200K / 5 Slide Poster"
    },
    {
        name: "Premium",
        price: "250K",
        period: "/ Single Poster",
        description: "Hasil maksimal dengan tingkat kerumitan tinggi.",
        features: ["Ultra High Quality", "Commercial Use License", "Unlimited Revisions", "Priority Support"],
        highlight: false,
        extra: "400K / 5 Slide Poster"
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-red-600 font-bold tracking-widest uppercase mb-4 text-sm">Pricing Plans</h2>
                <h3 className="text-4xl md:text-5xl font-black text-white mb-16">PILIH PAKET SESUAI KEBUTUHANMU</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative p-8 rounded-3xl border ${plan.highlight
                                    ? "bg-white text-black border-red-600 scale-105 z-10"
                                    : "bg-black text-white border-white/10"
                                }`}
                        >
                            {plan.highlight && (
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                                    MOST POPULAR
                                </span>
                            )}
                            <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{plan.name}</h4>
                            <div className="mb-4">
                                <span className="text-4xl font-black">{plan.price}</span>
                                <span className={`text-sm ${plan.highlight ? "text-gray-600" : "text-gray-400"}`}>
                                    {plan.period}
                                </span>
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
                                <p className="font-bold">{plan.extra}</p>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${plan.highlight
                                        ? "bg-red-600 text-white hover:bg-black"
                                        : "bg-white text-black hover:bg-red-600 hover:text-white"
                                    }`}
                            >
                                Pilih Paket
                            </motion.button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
