import React from 'react'
import Image from 'next/image'

const Footer = () => {
    return (
        <footer className="hidden md:block relative w-full overflow-hidden bg-[#0a0a0a] text-white border-t border-white/5 pt-20 pb-10">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#ffcf2e]/10 blur-[120px] pointer-events-none"></div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12">
                
                {/* Left Column (Logo, Contact, Socials) */}
                <div className="md:col-span-5 flex flex-col justify-between">
                    <div>
                        {/* Logo area */}
                        <div className="mb-6 inline-block">
                            <Image loading="lazy" src="/POF Rental.com-03.png" alt="POF Rental Logo" width={180} height={100} className="object-contain" />
                        </div>

                        <p className="text-zinc-400 text-sm leading-relaxed mb-10 max-w-sm">
                            Experience the pinnacle of luxury driving in Dubai. Pupil of Fate offers an exclusive fleet of supercars, prestige SUVs, and professional VIP chauffeur services.
                        </p>

                        {/* Contact */}
                        <div className="space-y-4 font-heading text-xl mb-12">
                            <a href="tel:+971501234567" className="flex items-center gap-3 text-zinc-300 hover:text-[#ffcf2e] transition-colors duration-300">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                +971 50 123 4567
                            </a>
                            <a href="mailto:info@pofrental.ae" className="flex items-center gap-3 text-zinc-300 hover:text-[#ffcf2e] transition-colors duration-300">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                info@pofrental.ae
                            </a>
                        </div>
                    </div>

                    {/* Socials Flex */}
                    <div className="flex flex-wrap gap-6 text-xs font-bold tracking-widest uppercase">
                        {['Facebook', 'Instagram', 'YouTube', 'LinkedIn'].map(social => (
                            <a key={social} href="#" className="text-zinc-500 hover:text-[#ffcf2e] transition-colors duration-300">
                                {social}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Columns (Links Grid) */}
                <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10 mt-6 md:mt-0">
                    {/* Column 1 */}
                    <div className="space-y-6">
                        <h3 className="font-heading text-lg font-bold tracking-widest uppercase text-white/90 mb-6">Fleet</h3>
                        <ul className="space-y-4 text-sm font-medium text-zinc-400">
                            <li><a href="/bookacar" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Supercars</a></li>
                            <li><a href="/bookacar" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Prestige SUVs</a></li>
                            <li><a href="/#chauffeur" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">VIP Chauffeur</a></li>
                        </ul>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-6">
                        <h3 className="font-heading text-lg font-bold tracking-widest uppercase text-white/90 mb-6">Services</h3>
                        <ul className="space-y-4 text-sm font-medium text-zinc-400">
                            <li><a href="/rent" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Monthly Rentals</a></li>
                            <li><a href="/services" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Window Tinting</a></li>
                            <li><a href="/services" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Corporate Leasing</a></li>
                        </ul>
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-6 col-span-2 sm:col-span-1">
                        <h3 className="font-heading text-lg font-bold tracking-widest uppercase text-white/90 mb-6">Info</h3>
                        <ul className="space-y-4 text-sm font-medium text-zinc-400">
                            <li><a href="#" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">About Us</a></li>
                            <li><a href="#" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Contact</a></li>
                            <li><a href="#" className="inline-block hover:text-[#ffcf2e] hover:translate-x-1 transition-all duration-300">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright Bar */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-600">
                <p>&copy; {new Date().getFullYear()} Pupil of Fate Car Rental. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Cookies</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer