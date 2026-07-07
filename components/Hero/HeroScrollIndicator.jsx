"use client";
import React from "react";
import { motion } from "framer-motion";

export default function HeroScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
        >
            <span className="text-white/60 text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
            <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden mt-2">
                <motion.div
                    animate={{
                        scaleY: [0, 1, 1, 0],
                        originY: [0, 0, 1, 1]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut",
                        times: [0, 0.4, 0.6, 1]
                    }}
                    className="absolute top-0 left-0 bg-white w-full h-full"
                />
            </div>
        </motion.div>
    );
}
