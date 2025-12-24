"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export function OceanDepth() {
    const sectionRef = useRef<HTMLElement>(null);
    const [depth, setDepth] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect();
                const sectionTop = rect.top;
                const sectionHeight = rect.height;
                const windowHeight = window.innerHeight;

                // Calculate progress through section (0 to 1)
                if (sectionTop < windowHeight && sectionTop > -sectionHeight) {
                    const scrolled = (windowHeight - sectionTop) / (windowHeight + sectionHeight);
                    setDepth(Math.min(Math.max(scrolled, 0), 1));
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Interpolate background color from blue to deep black/navy
    const getBackgroundColor = (progress: number) => {
        // Start: #0077be (Ocean Blue) -> End: #020b14 (Abyss)
        // Simple approximation or just use opacity overlay
        return `rgba(2, 11, 20, ${Math.min(progress * 1.5, 0.95)})`;
    };

    return (
        <section
            id="ocean"
            ref={sectionRef}
            className="relative min-h-[150vh] bg-ocean-blue transition-colors duration-700 py-20 text-white overflow-hidden"
        >
            {/* Dynamic Overlay for Darkening Effect */}
            <div
                className="absolute inset-0 pointer-events-none z-0 bg-navy transition-opacity duration-100 ease-linear"
                style={{ opacity: depth }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">The Depths Below</h2>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        The ocean is deeper than the highest peak on Earth is tall.
                    </p>
                </div>

                <div className="relative flex justify-center gap-8 md:gap-32 h-[800px] items-end pb-10">
                    {/* Markers */}
                    <div className="absolute top-10 left-0 md:left-20 bg-white/10 p-4 rounded-lg backdrop-blur-sm animate-pulse-slow">
                        <p className="font-bold">Sea Level (0m)</p>
                    </div>

                    <div className="absolute top-[30%] left-0 md:left-20 bg-white/10 p-4 rounded-lg backdrop-blur-sm opacity-80">
                        <p className="font-bold">Titanic Wreck (~3,800m)</p>
                    </div>

                    <div className="absolute bottom-40 right-0 md:right-20 bg-orange/20 border border-orange p-6 rounded-lg backdrop-blur-sm z-20 max-w-xs">
                        <p className="font-bold text-orange text-lg mb-2">Did You Know?</p>
                        <p className="text-sm">If Mount Everest were placed at the bottom, there would still be <span className="font-bold text-white">2km of water</span> above its peak.</p>
                    </div>


                    {/* Comparison Visuals */}

                    {/* Mt Everest */}
                    <div className="relative flex flex-col items-center group">
                        <div
                            className="w-16 md:w-32 bg-gradient-to-t from-gray-500 to-white transform origin-bottom transition-transform hover:scale-105 duration-500"
                            style={{ height: '530px', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} // Approximate scale relative to trench
                        ></div>
                        <div className="mt-4 text-center">
                            <p className="font-bold text-lg">Mt. Everest</p>
                            <p className="opacity-75">8,848m</p>
                        </div>
                    </div>

                    {/* Mariana Trench */}
                    <div className="relative flex flex-col items-center">
                        <div className="w-2 md:w-2 h-full bg-white/20 absolute top-0 -z-10 dashed-line"></div>
                        <div
                            className="w-16 md:w-32 bg-gradient-to-b from-blue-900 to-black rounded-b-full border-x border-b border-ocean-blue/30"
                            style={{ height: '659px' }} // Taller than Everest
                        >
                            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full text-center">
                                <ArrowDown className="mx-auto mb-2 animate-bounce" />
                                <span className="text-xs opacity-70">Challenger Deep</span>
                            </div>
                        </div>
                        <div className="mt-4 text-center">
                            <p className="font-bold text-lg text-ocean-blue bg-white/10 px-2 rounded">Mariana Trench</p>
                            <p className="opacity-75">10,994m</p>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-12 bg-navy/50 p-6 rounded-2xl backdrop-blur-md inline-block mx-auto">
                    <p className="text-2xl font-light">
                        Current Virtual Depth: <span className="font-mono font-bold text-ocean-blue">{(depth * 11000).toFixed(0)}m</span>
                    </p>
                </div>
            </div>


        </section>
    );
}
