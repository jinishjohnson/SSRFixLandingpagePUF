import React from "react";
import HeroVideo from "./HeroVideo";
import HeroTitle from "./HeroTitle";
import HeroRotatingText from "./HeroRotatingText";
import HeroSearchBar from "./HeroSearchBar";
import HeroScrollIndicator from "./HeroScrollIndicator";

const Hero = () => {
    return (
        <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* Video Background */}
            <HeroVideo />

            {/* Content */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
                <HeroTitle />
                <HeroRotatingText />
                <HeroSearchBar />
            </div>

            {/* Scroll indicator */}
            <HeroScrollIndicator />
        </section>
    );
};

export default Hero;