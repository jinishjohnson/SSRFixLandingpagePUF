"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function HeroSearchBar() {
    const [searchBrand, setSearchBrand] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="mt-6 w-full max-w-3xl bg-white/5 backdrop-blur-[40px] backdrop-saturate-[150%] border border-white/10 p-4 md:p-2 md:rounded-full rounded-[2rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 relative overflow-hidden ring-1 ring-white/5"
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none"></div>
            <div className="flex-1 w-full relative px-6 py-3 md:py-2 border-b md:border-b-0 md:border-r border-white/10 flex flex-col items-start justify-center">
                <label className="block text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-1">Search</label>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a model..."
                    className="w-full bg-transparent text-white font-semibold placeholder:text-zinc-500 focus:outline-none text-sm"
                />
            </div>

            <div className="flex-1 w-full relative px-6 py-3 md:py-2 border-b md:border-b-0 md:border-r border-white/10 flex flex-col items-start justify-center">
                <label className="block text-[10px] uppercase tracking-widest text-[#ffcf2e] font-bold mb-1">Brand</label>
                <select
                    aria-label="Select Car Brand"
                    value={searchBrand}
                    onChange={(e) => setSearchBrand(e.target.value)}
                    className="w-full bg-transparent text-white font-semibold uppercase tracking-wider focus:outline-none appearance-none cursor-pointer text-sm"
                >
                    <option value="all" className="bg-zinc-900 text-white">All Brands</option>
                    <option value="rolls-royce" className="bg-zinc-900 text-white">Rolls Royce</option>
                    <option value="lamborghini" className="bg-zinc-900 text-white">Lamborghini</option>
                    <option value="ferrari" className="bg-zinc-900 text-white">Ferrari</option>
                    <option value="mclaren" className="bg-zinc-900 text-white">McLaren</option>
                    <option value="bentley" className="bg-zinc-900 text-white">Bentley</option>
                    <option value="porsche" className="bg-zinc-900 text-white">Porsche</option>
                    <option value="mercedes" className="bg-zinc-900 text-white">Mercedes-AMG</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
            </div>

            <a
                href={`/bookacar?brand=${searchBrand}${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ''}`}
                className="w-full md:w-auto px-10 py-4 bg-[#ffcf2e] text-black font-bold uppercase tracking-widest rounded-full transition-all duration-300 hover:bg-white flex items-center justify-center gap-2 group"
            >
                Search
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 group-hover:translate-x-1 transition-transform"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
        </motion.div>
    );
}
