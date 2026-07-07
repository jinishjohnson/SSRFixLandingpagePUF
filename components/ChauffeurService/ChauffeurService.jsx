import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const ChauffeurService = () => {
    return (
        <section className="relative w-full flex flex-col md:block md:h-[80vh] md:min-h-[600px] overflow-hidden bg-white">
            {/* Image Section */}
            <div
                className="relative w-full h-[55vh] md:h-auto md:absolute md:inset-0 z-0 group"
            >
                <div className="absolute inset-0">
                    {/* Desktop Image */}
                    <Image loading="lazy" src="/chauffeur-desktop.webp"
                        alt="POF Personal Chauffeur"
                        fill
                        className="hidden md:block object-cover object-[center_top] transition-transform duration-1000 md:group-hover:scale-105 saturate-[1.1] contrast-[1.1]"
                    />
                    {/* Mobile Image */}
                    <Image loading="lazy" src="/chauffeur-mobile.webp"
                        alt="POF Personal Chauffeur Mobile"
                        fill
                        className="md:hidden object-cover object-[center_top] transition-transform duration-1000 saturate-[1.1] contrast-[1.1]"
                    />
                </div>
                {/* Dark Gradient Overlay (Desktop Only) */}
                <div className="hidden md:block absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent z-10"></div>
                {/* Vignette Overlay (Desktop Only) */}
                <div className="hidden md:block absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.4)_100%)] group-hover:opacity-50 transition-opacity duration-700 z-10"></div>
            </div>

            {/* Content Section */}
            <div className="w-full max-w-7xl mx-auto relative z-20 flex flex-col justify-center px-6 py-12 md:py-0 md:h-full md:px-6">
                {/* Text Section */}
                <div
                    className="w-full md:w-[60%] lg:w-[45%] text-center md:text-left md:ml-auto md:bg-black/40 md:backdrop-blur-xl md:p-12 md:border md:border-white/10 md:rounded-3xl md:shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                >
                    {/* Desktop Heading */}
                    <h2 className="hidden md:block font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-tight mb-6 drop-shadow-lg">
                        Your Personal <br /><span className="text-[#ffcf2e]">Chauffeur,</span> <br /> On Demand
                    </h2>
                    {/* Mobile Heading */}
                    <h2 className="md:hidden font-heading text-[26px] leading-[1.3] text-black mb-4">
                        Your <span className="font-extrabold">Personal Chauffeur,</span> On Demand
                    </h2>

                    {/* Desktop Text */}
                    <p className="hidden md:block text-lg md:text-xl font-medium text-zinc-200 leading-relaxed mb-10 drop-shadow-md">
                        Sit back, relax, and let us take the wheel. Our premium chauffeur service brings a touch of elegance to every journey.
                    </p>
                    {/* Mobile Text */}
                    <p className="md:hidden text-[15px] text-black font-medium leading-relaxed mb-8 px-2">
                        Sit back, relax, and let us take the wheel. Our premium chauffeur service brings a touch of elegance to every journey.
                    </p>

                    {/* Desktop Button */}
                    <Link href="/">
                        <button className="hidden md:inline-block px-8 py-4 rounded-full font-bold uppercase tracking-widest bg-white text-black hover:bg-[#ffcf2e] transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,207,46,0.6)]">
                            Reserve Chauffeur
                        </button>
                    </Link>
                    {/* Mobile Button */}
                    <Link href="/">
                        <button className="md:hidden cursor-pointer w-[90%] max-w-[300px] mx-auto py-3.5 rounded-lg font-bold text-sm bg-[#ffcf2e] text-black">
                            Book A Chauffeur
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default ChauffeurService
