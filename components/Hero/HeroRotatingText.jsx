"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const pupilevents = [
    "Event",
    "Race",
    "Rental",
    "Service",
    "Tour",
    "Elite"
];

export default function HeroRotatingText() {
    const [currentEventIndex, setCurrentEventIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentEventIndex((prev) => (prev + 1) % pupilevents.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="font-heading relative flex justify-center items-center uppercase h-8 md:h-10 text-xs sm:text-sm md:text-lg lg:text-5xl xl:text-5xl font-semibold text-white/90 tracking-wide mb-6 md:mb-12 drop-shadow-lg w-full max-w-4xl overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentEventIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="absolute uppercase"
                >
                    {pupilevents[currentEventIndex]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
