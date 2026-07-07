"use client";
import React from "react";
import { motion } from "framer-motion";

export default function HeroTitle() {
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="mb-0 md:mb-6"
            >
                <h2 className="font-sans text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-[85px] font-normal text-white tracking-tight mb-0 md:mb-8 drop-shadow-2xl uppercase leading-tight">
                    Luxury begin
                </h2>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="font-sans text-[2.2rem] min-[375px]:text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-extrabold text-white tracking-tight mb-0 md:mb-12 drop-shadow-2xl uppercase leading-none flex items-center justify-center whitespace-nowrap"
            >
                <span>PUPIL</span>
                <span className="text-[#ffcf2e] ml-2 sm:ml-3 md:ml-4 lg:ml-6">
                    of Fate
                </span>
            </motion.h1>
        </>
    );
}
