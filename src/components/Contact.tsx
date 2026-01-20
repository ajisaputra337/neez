"use client";

import { motion } from "framer-motion";
import { Instagram, Send, Phone, ArrowUpRight } from "lucide-react";

export default function Contact() {
    return (
        <footer id="contact" className="py-24 bg-black border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-red-600 font-bold tracking-widest uppercase mb-4 text-sm">Get in Touch</h2>
                        <h3 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
                            MARI BUAT KARYA <br /> LUAR BIASA BERSAMA
                        </h3>
                        <p className="text-gray-400 text-xl mb-12 max-w-lg leading-relaxed">
                            Punya ide menarik? Hubungi Neez sekarang melalui platform favoritmu dan mari wujudkan desain impianmu.
                        </p>

                        <div className="flex flex-wrap gap-8">
                            <a href="https://instagram.com/neez.amv" target="_blank" className="flex items-center gap-3 text-white hover:text-red-600 transition-colors group">
                                <div className="p-4 rounded-full bg-zinc-900 group-hover:bg-red-600 transition-colors">
                                    <Instagram size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">Instagram</p>
                                    <p className="font-bold">@neez.amv</p>
                                </div>
                            </a>

                            <a href="https://wa.me/6283125441362" target="_blank" className="flex items-center gap-3 text-white hover:text-red-600 transition-colors group">
                                <div className="p-4 rounded-full bg-zinc-900 group-hover:bg-red-600 transition-colors">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">WhatsApp</p>
                                    <p className="font-bold">083125441362</p>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-zinc-900 border border-white/10 p-10 rounded-3xl">
                            <h4 className="text-2xl font-bold text-white mb-8">Kirim Pesan Langsung</h4>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-500 text-xs font-bold uppercase mb-2">Nama Lengkap</label>
                                    <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="Masukkan nama anda" />
                                </div>
                                <div>
                                    <label className="block text-gray-500 text-xs font-bold uppercase mb-2">Email / No WhatsApp</label>
                                    <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="Masukkan kontak anda" />
                                </div>
                                <div>
                                    <label className="block text-gray-500 text-xs font-bold uppercase mb-2">Pesan</label>
                                    <textarea rows={4} className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-red-600 transition-colors resize-none" placeholder="Ceritakan ide desain anda"></textarea>
                                </div>
                                <button className="w-full py-4 bg-red-600 text-white font-black rounded-xl hover:bg-red-700 transition-all flex items-center justify-center gap-2 group/btn">
                                    Kirim Pesan
                                    <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm italic">
                        &copy; {new Date().getFullYear()} Neez Portfolio. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
