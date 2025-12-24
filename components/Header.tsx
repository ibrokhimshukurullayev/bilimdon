"use client";

import { useEffect, useState } from "react";
import { Bird, Menu, X } from "lucide-react";
import Link from "next/link";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Ear Health", href: "/ear-health" },
        { name: "Ocean Depth", href: "/ocean-depth" },
        { name: "Plastic Pollution", href: "/plastic-pollution" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
                ? "bg-white/80 dark:bg-navy/80 backdrop-blur-md shadow-lg py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-ocean-blue rounded-full text-white group-hover:bg-orange transition-colors">
                        <Bird size={24} />
                    </div>
                    <span className="text-2xl font-bold text-ocean-dark dark:text-white tracking-tight">
                        BILIMDON
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-gray-700 dark:text-gray-200 hover:text-ocean-blue dark:hover:text-ocean-blue font-medium transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-ocean-blue after:transition-all hover:after:w-full"
                        >
                            {link.name}
                        </Link>
                    ))}
                    {/* <button className="bg-ocean-blue hover:bg-orange text-white px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-md hover:shadow-lg">
                        Get Started
                    </button> */}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-ocean-dark dark:text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-navy border-t border-gray-100 dark:border-navy-light shadow-xl animate-in slide-in-from-top-5">
                    <div className="flex flex-col p-6 gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-gray-800 dark:text-gray-200"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
