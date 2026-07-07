"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ContactModal from "../ContactModal/ContactModal";



export default function Navbar() {
    const pathname = usePathname();
    const isCarDetail = pathname && pathname.startsWith('/bookacar/') && pathname !== '/bookacar';
    const isCatalog = pathname === '/bookacar';
    const showBackButton = isCarDetail || isCatalog;
    const backButtonHref = isCarDetail ? '/bookacar' : '/';

    const [activeTab, setActiveTab] = useState("home");
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);

    const navItems = [
        {
            id: "home",
            label: "Home",
            href: "/",
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        },
        {
            id: "book",
            label: "Book",
            href: "/bookacar",
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        },
        {
            id: "reels",
            label: "Reels",
            href: "/reels",
            mobileOnly: true,
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        },
        {
            id: "rent",
            label: "Rent",
            href: "/rent",
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        },
        {
            id: "membership",
            label: "Membership",
            href: "/membership",
            desktopOnly: true,
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
        },
        {
            id: "services",
            label: "Services",
            href: "/services",
            desktopOnly: true,
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        },
        {
            id: "ai",
            label: "AI Bot",
            href: "#",
            action: "open-ai",
            mobileOnly: true,
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
        },
        {
            id: "menu",
            label: "Services",
            href: "#",
            action: "open-menu",
            mobileOnly: true,
            icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
        }
    ];

    // Handle active tab highlighting using route matching and IntersectionObserver for the home page
    useEffect(() => {
        const sections = ["home", "about"]; // Removed reels from scroll spy since it's a separate page now

        // Route-based active tab enforcement
        if (pathname && pathname.startsWith("/bookacar")) {
            setActiveTab("book");
            return;
        }
        if (pathname && pathname.startsWith("/reels")) {
            setActiveTab("reels");
            return;
        }
        if (pathname && pathname.startsWith("/rent")) {
            setActiveTab("rent");
            return;
        }
        if (pathname && pathname.startsWith("/services")) {
            setActiveTab("services");
            return;
        }
        if (pathname && pathname.startsWith("/membership")) {
            setActiveTab("membership");
            return;
        }

        // Only run scroll spy on the home page
        if (pathname !== "/") return;

        // 1. IntersectionObserver for active tab
        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -60% 0px",
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    setActiveTab(id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        const sectionElements = sections.map(id => document.getElementById(id)).filter(Boolean);
        sectionElements.forEach(el => observer.observe(el));

        return () => {
            sectionElements.forEach(el => observer.unobserve(el));
            observer.disconnect();
        };
    }, [pathname]);

    // Separate ultra-lightweight scroll listener just for the navbar shrink effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        let ticking = false;
        const throttledScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", throttledScroll, { passive: true });
        handleScroll(); // Initial check

        return () => window.removeEventListener("scroll", throttledScroll);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none w-full">
                <motion.div
                    animate={{
                        height: isScrolled ? "64px" : "80px",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`pointer-events-auto w-full flex items-center relative transition-all duration-300 bg-white/5 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.1)]`}
                >
                    <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-center md:justify-between relative">

                        {/* Back Button (Dynamic for Catalog & Car Details) */}
                        {showBackButton && (
                            <div className="absolute left-6 flex items-center z-20 md:hidden">
                                <a href={backButtonHref} className="p-2 -ml-2 text-black hover:text-[#d8a800] transition-colors rounded-full hover:bg-black/5">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 md:w-6 md:h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </a>
                            </div>
                        )}

                        {/* Logo/Icon Area */}
                        <div className="flex items-center shrink-0">
                            <a href="#" className="flex items-center group shrink-0">
                                <Image
                                    src="/logo.png"
                                    alt="PUF Logo"
                                    width={160}
                                    height={40}
                                    priority
                                    className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                />
                            </a>
                        </div>

                        <nav
                            className={`hidden md:flex items-center gap-1.5 p-1 transition-colors duration-300 rounded-full border bg-black/20 border-white/10 backdrop-blur-md`}
                        >
                            {navItems.filter(item => !item.mobileOnly).map((item) => {
                                const isActive = activeTab === item.id;
                                return (
                                    <Link
                                        key={item.id}
                                        href={item.href}
                                        onClick={(e) => {
                                            if (item.action === "open-ai") {
                                                e.preventDefault();
                                                window.dispatchEvent(new CustomEvent('open-chat-widget'));
                                            }
                                        }}
                                        className={`relative px-4 py-2 text-sm font-bold transition-colors duration-300 rounded-full ${isActive
                                            ? "text-black"
                                            : "text-zinc-300 hover:text-white"
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="activeTabHighlight"
                                                className="absolute inset-0 bg-white shadow-sm rounded-full z-0"
                                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative z-10">{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Contact Button (Highly Attractive) */}
                        <div className="hidden md:flex items-center shrink-0">
                            <button
                                onClick={() => setIsContactOpen(true)}
                                className="group relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-black transition-all duration-300 bg-[#ffcf2e] rounded-full shadow-[0_0_15px_rgba(255,207,46,0.4)] hover:bg-[#ffcf2e]/90 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,207,46,0.6)] shrink-0"
                            >
                                <span className="flex items-center gap-1.5">
                                    <span>Get In Touch</span>
                                    <svg
                                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300 ease-out"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                                        />
                                    </svg>
                                </span>
                            </button>
                        </div>

                    </div>
                </motion.div>
            </header>

            {/* Mobile Bottom Navigation Bar (Android/iOS App Style) */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-t border-black/5 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">



                <div className="flex items-center justify-around px-2 py-3">
                    {navItems.filter(item => !item.desktopOnly).map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                onClick={(e) => {
                                    if (item.action === "open-ai") {
                                        e.preventDefault();
                                        window.dispatchEvent(new CustomEvent('open-chat-widget'));
                                    } else if (item.action === "open-menu") {
                                        e.preventDefault();
                                        setIsMenuOpen(!isMenuOpen);
                                    } else {
                                        setIsMenuOpen(false);
                                    }
                                }}
                                className={`relative flex flex-col items-center justify-center w-14 sm:w-16 transition-colors duration-300 ${isActive ? 'text-[#d8a800]' : 'text-zinc-400 hover:text-black'}`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="mobileActiveIndicator"
                                        className="absolute -top-3 w-10 h-1 bg-[#d8a800] rounded-b-full"
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <div className={`mb-1 transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`}>
                                    {item.icon}
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* Full Screen Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="md:hidden fixed inset-0 z-40 bg-zinc-950 text-white pt-24 pb-32 px-6 overflow-y-auto"
                    >
                        <div className="flex flex-col gap-6">
                            <h3 className="text-[#ffcf2e] font-heading text-xl font-bold uppercase tracking-widest mb-4 border-b border-zinc-800 pb-4">Our Services</h3>

                            <a href="/bookacar" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-between group">
                                <span className="text-2xl font-bold uppercase tracking-wider group-hover:text-[#ffcf2e] transition-colors">Luxury Car Rental</span>
                                <svg className="w-6 h-6 text-zinc-600 group-hover:text-[#ffcf2e]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                            </a>

                            <a href="/#chauffeur" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-between group">
                                <span className="text-2xl font-bold uppercase tracking-wider group-hover:text-[#ffcf2e] transition-colors">Chauffeur Service</span>
                                <svg className="w-6 h-6 text-zinc-600 group-hover:text-[#ffcf2e]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                            </a>

                            <a href="/services" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-between group">
                                <span className="text-2xl font-bold uppercase tracking-wider group-hover:text-[#ffcf2e] transition-colors">Window Tinting</span>
                                <svg className="w-6 h-6 text-zinc-600 group-hover:text-[#ffcf2e]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                            </a>

                            <a href="/services" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-between group">
                                <span className="text-2xl font-bold uppercase tracking-wider group-hover:text-[#ffcf2e] transition-colors">Paint Protection Film</span>
                                <svg className="w-6 h-6 text-zinc-600 group-hover:text-[#ffcf2e]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                            </a>
                        </div>

                        <div className="mt-16 flex flex-col gap-4">
                            <a href="https://wa.me/971501234567" className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl text-center uppercase tracking-widest shadow-lg flex justify-center items-center gap-2">
                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                WhatsApp Us
                            </a>
                        </div>

                        {/* Close button (top right) */}
                        <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-6 p-2 rounded-full bg-zinc-800 text-white hover:bg-[#ffcf2e] hover:text-black transition-colors">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Contact Popup Form */}
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </>
    );
}

