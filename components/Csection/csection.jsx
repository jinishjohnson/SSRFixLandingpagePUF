import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Csection = () => {
    return (
        <section className='relative h-[450px] md:h-[450px] w-full bg-black flex items-center justify-center overflow-hidden'>
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image loading="lazy" src="/pof-rental-car-listing-banner.webp"
                    alt="POF Rental Fleet"
                    fill
                    className="object-cover opacity-50"
                />
            </div>

            {/* Content & CTA */}
            <div className='relative z-10 text-center px-4'>
                <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white mb-6">
                    Ready to Drive Your <span className="text-[#ffcf2e]">Dream Car?</span>
                </h2>
                <Link href="/bookacar">
                    <button className="px-8 py-3 md:px-10 md:py-4 rounded-full font-bold uppercase tracking-widest bg-[#ffcf2e] text-black hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(255,207,46,0.6)] hover:shadow-[0_0_25px_rgba(255,207,46,0.9)]">
                        View Full Fleet
                    </button>
                </Link>
            </div>
        </section>
    )
}

export default Csection