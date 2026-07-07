"use client";

import React from "react";
import { motion, useTransform } from "framer-motion";
import Link from "next/link";

export default function ServiceExperience({ scrollYProgress, carData }) {
    // Phase 1: 0% to 33% (Intro)
    const opacityPhase1 = useTransform(scrollYProgress, [0, 0.28, 0.32, 1], [1, 1, 0, 0]);
    const displayPhase1 = useTransform(scrollYProgress, (p) => (p > 0.32 ? "none" : "block"));
    const yPhase1 = useTransform(scrollYProgress, [0, 0.33, 1], [0, -50, -50]);

    // Phase 2: 33% to 66% (Design)
    const opacityPhase2 = useTransform(scrollYProgress, [0, 0.34, 0.4, 0.6, 0.65, 1], [0, 0, 1, 1, 0, 0]);
    const displayPhase2 = useTransform(scrollYProgress, (p) => (p < 0.34 || p > 0.65 ? "none" : "block"));
    const yPhase2 = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [50, 50, -50, -50]);

    // Phase 3: 66% to 100% (Specs)
    const opacityPhase3 = useTransform(scrollYProgress, [0, 0.67, 0.75, 1], [0, 0, 1, 1]);
    const displayPhase3 = useTransform(scrollYProgress, (p) => (p < 0.67 ? "none" : "block"));
    const yPhase3 = useTransform(scrollYProgress, [0, 0.66, 1], [50, 50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden text-white flex flex-col justify-center items-center md:items-start md:p-24 text-center md:text-left">
            {/* Dark overlay to ensure text is readable over the bright car image */}
            <div className="absolute inset-0 bg-black/40 z-0" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-center items-center md:items-start">

                {/* Phase 1: Hero */}
                <motion.div
                    style={{ opacity: opacityPhase1, y: yPhase1, display: displayPhase1 }}
                    className="absolute w-full left-0 right-0 md:left-6 md:right-auto px-6 md:px-0 top-1/2 transform -translate-y-1/2"
                >
                    <h2 className="font-heading text-[32px] leading-tight md:text-7xl lg:text-8xl font-extrabold uppercase tracking-tighter mb-4 text-white">
                        {carData.tabName || "Porsche"}
                    </h2>
                    <p className="text-xl md:text-4xl font-light text-[#ffcf2e] mb-8">
                        {carData.pricePerDay || "€1.5M"} <span className="text-sm md:text-xl text-zinc-300">/ Day</span>
                    </p>
                    <Link href="/bookacar" className="pointer-events-auto">
                        <button className="px-8 py-3 md:px-12 md:py-4 text-sm md:text-lg rounded-full font-bold uppercase tracking-widest bg-[#ffcf2e] text-black hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(255,207,46,0.6)]">
                            Inquire Now
                        </button>
                    </Link>
                </motion.div>

                {/* Phase 2: Design */}
                <motion.div
                    style={{ opacity: opacityPhase2, y: yPhase2, display: displayPhase2 }}
                    className="absolute w-full left-0 right-0 px-6 md:px-0 text-center top-1/2 transform -translate-y-1/2"
                >
                    <h2 className="font-heading text-[28px] md:text-6xl font-extrabold uppercase tracking-tight mb-4 text-[#ffcf2e]">
                        Design
                    </h2>
                    <p className="text-base md:text-3xl font-light text-zinc-200 max-w-2xl mx-auto leading-relaxed">
                        {carData.phase2Desc || "Carbon Fiber Monocoque"}
                    </p>
                </motion.div>

                {/* Phase 3: Engine */}
                <motion.div
                    style={{ opacity: opacityPhase3, y: yPhase3, display: displayPhase3 }}
                    className="absolute w-full left-0 right-0 md:left-auto md:right-6 px-6 md:px-0 text-center md:text-right top-1/2 transform -translate-y-1/2"
                >
                    <h2 className="font-heading text-[28px] md:text-6xl font-extrabold uppercase tracking-tight mb-6 text-[#ffcf2e]">
                        Engine
                    </h2>
                    
                    <div className="flex flex-col items-center md:items-end gap-6">
                        <div>
                            <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-widest font-bold mb-1">Configuration</p>
                            <p className="text-2xl md:text-5xl font-light text-white">{carData.engine || "V12"}</p>
                        </div>
                        <div>
                            <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-widest font-bold mb-1">Horsepower</p>
                            <p className="text-2xl md:text-5xl font-light text-white">{carData.hp || "750 HP"}</p>
                        </div>
                        <div>
                            <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-widest font-bold mb-1">0-100 km/h</p>
                            <p className="text-2xl md:text-5xl font-light text-white">{carData.zeroTo100 || "3.0s"}</p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
