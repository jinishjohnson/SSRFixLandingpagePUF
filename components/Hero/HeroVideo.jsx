"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MuxPlayer from "@mux/mux-player-react";

export default function HeroVideo() {
    const { scrollY } = useScroll();
    const videoY = useTransform(scrollY, [0, 1000], ["0px", "300px"]);
    const videoOpacity = useTransform(scrollY, [0, 800], [1, 0.2]);
    const videoScale = useTransform(scrollY, [0, 800], [1, 1.15]);

    return (
        <motion.div
            className="absolute inset-0 w-full h-full z-0 origin-center"
            style={{ y: videoY, opacity: videoOpacity, scale: videoScale }}
        >
            <MuxPlayer
                playbackId="gO5wfIXgRYGg9tISNCdZNszfc1ruWZk02Vy0078cHJRyc"
                autoPlay="muted"
                loop
                muted
                playsInline
                streamType="on-demand"
                poster="https://image.mux.com/gO5wfIXgRYGg9tISNCdZNszfc1ruWZk02Vy0078cHJRyc/thumbnail.webp?time=0"
                style={{ height: '100%', width: '100%', '--media-object-fit': 'cover', '--media-object-position': 'center' }}
                className="w-full h-full [&::part(center-play-button)]:hidden [&::part(loading)]:hidden"
            />
            {/* Overlay gradient for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90 z-10" />
        </motion.div>
    );
}
