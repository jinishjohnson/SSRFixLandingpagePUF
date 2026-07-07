import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const PremiumMembership = () => {
    return (
        <section className="relative w-full bg-white  px-4 md:px-8 overflow-hidden mt-10">
            <div
                className="max-w-4xl mx-auto bg-white rounded-3xl shadow-[0_10px_60px_rgba(0,0,0,0.08)] border border-black/5 relative flex flex-col items-center px-6 py-16 md:px-12 md:py-20 mt-16"
            >
                {/* SVG Badge floating at top center */}
                <div
                    className="absolute -top-28 left-1/2 -translate-x-1/2 w-44 md:w-56 aspect-[3/4] z-10"
                >
                    <Image loading="lazy" src="/Premium-membership-tag.0ty30v85i5x1~.svg"
                        alt="Premium Membership"
                        fill
                        className="object-contain drop-shadow-2xl"
                    />
                </div>

                {/* Icons Row */}
                <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 mt-20 mb-16 relative z-10">
                    {/* Icon 1: Special Discounts */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-14 h-14 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" className="w-full h-full">
                                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                                <path d="m15 9-6 6" /><path d="M9 9h.01" /><path d="M15 15h.01" />
                            </svg>
                        </div>
                        <span className="text-black font-bold text-sm leading-tight max-w-[120px]">Special Discounts</span>
                    </div>

                    {/* Icon 2: Free Deposit */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-14 h-14 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" className="w-full h-full">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" /><circle cx="12" cy="11" r="3" /><path d="M12 11h.01" />
                            </svg>
                        </div>
                        <span className="text-black font-bold text-sm leading-tight max-w-[120px]">Free Deposit</span>
                    </div>

                    {/* Icon 3: Free Rent on Birthday */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-14 h-14 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" className="w-full h-full">
                                <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" /><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2 1 2 1" /><path d="M2 21h20" /><path d="M7 8v2" /><path d="M12 8v2" /><path d="M17 8v2" /><path d="M7 4h.01" /><path d="M12 4h.01" /><path d="M17 4h.01" />
                            </svg>
                        </div>
                        <span className="text-black font-bold text-sm leading-tight max-w-[140px]">Free Rent on Birthday</span>
                    </div>

                    {/* Icon 4: Free Delivery */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-14 h-14 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" className="w-full h-full">
                                <circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6" /><path d="m15.5 7.5 3 3L22 7l-3-3" />
                            </svg>
                        </div>
                        <span className="text-black font-bold text-sm leading-tight max-w-[140px]">Free Delivery and Pickup</span>
                    </div>
                </div>

                {/* Text and CTA */}
                <div className="w-full max-w-2xl flex flex-col items-center text-center space-y-6 z-10">
                    <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug text-black">
                        No Deposit Required for POF Rental Members!
                    </h2>
                    <p className="text-zinc-700 text-sm md:text-base leading-relaxed font-medium">
                        Unlock exclusive benefits, premium upgrades, and members-only discounts. Elevate your driving experience with our membership plans.
                    </p>
                    <div className="pt-4">
                        <Link href="/membership">
                            <button className="bg-[#ffcf2e] hover:bg-[#e6b927] text-black font-bold uppercase tracking-wide px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(255,207,46,0.4)] hover:shadow-[0_0_25px_rgba(255,207,46,0.6)]">
                                Become a member now!
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PremiumMembership
