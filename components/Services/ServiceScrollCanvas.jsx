"use client";

import React, { useRef, useEffect } from "react";
import { useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 240;

export default function ServiceScrollCanvas({ scrollYProgress, folderPath }) {
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);

    const getFrameString = (index) => {
        const paddedIndex = index.toString().padStart(3, '0');
        return `${folderPath}/ezgif-frame-${paddedIndex}.jpg`;
    };

    // Preload images
    useEffect(() => {
        imagesRef.current = []; // Clear old images
        const preloadImages = () => {
            for (let i = 1; i <= TOTAL_FRAMES; i++) {
                const img = new Image();
                img.src = getFrameString(i);
                imagesRef.current[i - 1] = img;
            }
        };
        preloadImages();

        // Try drawing frame 0 immediately after preloading starts
        setTimeout(() => drawFrame(0), 100);
    }, [folderPath]);

    // Draw frame function
    const drawFrame = (frameIndex) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        const img = imagesRef.current[frameIndex];

        if (!img) return;

        const render = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);

            ctx.clearRect(0, 0, rect.width, rect.height);

            // Using object-fit: cover logic for the car to fill screen elegantly
            const imgAspect = img.width / img.height;
            const canvasAspect = rect.width / rect.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (imgAspect > canvasAspect) {
                // canvas is taller than image (scale height to match)
                drawHeight = rect.height;
                drawWidth = rect.height * imgAspect;
                offsetY = 0;
                offsetX = (rect.width - drawWidth) / 2;
            } else {
                // canvas is wider than image (scale width to match)
                drawWidth = rect.width;
                drawHeight = rect.width / imgAspect;
                offsetX = 0;
                offsetY = (rect.height - drawHeight) / 2;
            }

            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        };

        if (img.complete && img.naturalHeight !== 0) {
            render();
        } else {
            img.onload = render;
        }
    };

    useEffect(() => {
        setTimeout(() => drawFrame(0), 100);

        const handleResize = () => drawFrame(Math.floor(scrollYProgress.get() * (TOTAL_FRAMES - 1)));
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [scrollYProgress]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.floor(latest * (TOTAL_FRAMES - 1));
        if (frameIndex >= 0 && frameIndex < TOTAL_FRAMES) {
            drawFrame(frameIndex);
        }
    });

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover z-0 bg-black"
            style={{ display: "block" }}
        />
    );
}
