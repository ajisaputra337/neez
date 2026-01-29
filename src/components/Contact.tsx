"use client";

import { Instagram, Phone, ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-6 overflow-hidden relative">
            {/* Background Stylized Typography */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.02] whitespace-nowrap">
                <span className="text-[20vw] font-black uppercase tracking-tighter leading-none">
                    CONTACT
                </span>
            </div>

            <div className="container mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <m.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="will-change-transform"
                    >
                        <h2 className="text-red-600 font-bold tracking-widest uppercase mb-4 text-sm">Get in Touch</h2>
                        <h3 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
                            MARI BUAT KARYA <br className="hidden sm:block" /> LUAR BIASA BERSAMA
                        </h3>
                        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-lg leading-relaxed">
                            Punya ide menarik atau butuh konsultasi desain? Hubungi Neez langsung via WhatsApp atau Instagram.
                        </p>
                    </m.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <m.a
                            href="https://wa.me/6283125441362"
                            target="_blank"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="group relative h-64 sm:h-80 bg-zinc-900 border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10">
                                <div className="p-4 rounded-3xl bg-black border border-white/5 w-fit mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Phone size={32} className="text-red-600" />
                                </div>
                                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">WHATSAPP</h4>
                                <p className="text-gray-500 text-sm font-medium">Fast Response & Consultation</p>
                            </div>
                            <div className="relative z-10 flex items-center justify-between">
                                <span className="text-white font-bold tracking-widest text-xs uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">Chat Now</span>
                                <ArrowUpRight className="text-white group-hover:text-red-600 group-hover:rotate-45 transition-all duration-500" size={32} />
                            </div>
                        </m.a>

                        <m.a
                            href="https://instagram.com/neez.amv"
                            target="_blank"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="group relative h-64 sm:h-80 bg-zinc-900 border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10">
                                <div className="p-4 rounded-3xl bg-black border border-white/5 w-fit mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Instagram size={32} className="text-red-600" />
                                </div>
                                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">INSTAGRAM</h4>
                                <p className="text-gray-500 text-sm font-medium">Portfolio & Latest Work</p>
                            </div>
                            <div className="relative z-10 flex items-center justify-between">
                                <span className="text-white font-bold tracking-widest text-xs uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">Visit Profile</span>
                                <ArrowUpRight className="text-white group-hover:text-red-600 group-hover:rotate-45 transition-all duration-500" size={32} />
                            </div>
                        </m.a>
                    </div>
                </div>

                <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                    <p className="text-gray-500 text-sm italic">
                        &copy; {new Date().getFullYear()} Neez Portfolio. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Terms of Service</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
