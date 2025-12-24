"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowDown, Info, Anchor, Cloud, Mountain } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function OceanDepthPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Background color interpolation: Sky -> Surface -> Mid -> Deep -> Abyss
    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.2, 0.5, 0.8, 1],
        ["#87CEEB", "#0077be", "#003566", "#001d3d", "#000000"]
    );

    return (
        <motion.div
            ref={containerRef}
            className="min-h-[400vh] relative"
            style={{ backgroundColor }}
        >
            <div className="fixed top-0 left-0 right-0 p-6 z-50 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium border border-white/20">
                    <Anchor size={16} />
                    <span>Depth Monitor</span>
                </div>
            </div>

            {/* Zone 1: The Surface (Epipelagic) 0-200m */}
            <div className="h-screen relative flex items-center justify-center text-white p-6">
                <div className="text-center z-10 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <h1 className="text-6xl md:text-8xl font-black mb-6 drop-shadow-lg">The Abyss</h1>
                        <p className="text-xl md:text-2xl font-light opacity-90 mb-12">
                            The ocean is deeper than the highest peak on Earth is tall. <br />
                            Scroll down to dive 11,000 meters into the unknown.
                        </p>
                        <ArrowDown className="mx-auto animate-bounce w-12 h-12" />
                    </motion.div>
                </div>
                <Cloud className="absolute top-20 left-[10%] opacity-80 w-24 h-24 text-white/40" />
                <Cloud className="absolute top-40 right-[15%] opacity-60 w-32 h-32 text-white/30" />
            </div>

            {/* Zone 2: Twilight Zone (Mesopelagic) 200m-1000m */}
            <div className="h-[80vh] flex items-center justify-center relative">
                <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-12 text-white">
                    <div>
                        <span className="text-sm font-mono border border-white/30 px-2 py-1 rounded mb-4 inline-block">200m - 1000m</span>
                        <h2 className="text-4xl font-bold mb-4">The Twilight Zone</h2>
                        <p className="text-lg opacity-80 leading-relaxed">
                            Light begins to fade. At this depth, photosynthesis is impossible. Creatures here have adapted with massive eyes to capture the faintest glimmer of sunlight, or have developed <strong>bioluminescence</strong> to create their own light.
                        </p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Info size={20} /> Did You Know?
                        </h3>
                        <p className="opacity-90">
                            Many creatures here migrate to the surface at night to feed and return to the depths at daybreak—the largest daily migration of biomass on the planet.
                        </p>
                    </div>
                </div>
            </div>

            {/* Visual Comparison Section (Crucial Requirement) */}
            <div className="min-h-screen flex flex-col items-center justify-center relative py-20 text-white overflow-hidden">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center z-10">Scale of the Deep</h2>

                <div className="relative w-full max-w-5xl h-[800px] flex justify-center items-end gap-12 md:gap-32 px-6">

                    {/* Mt Everest (Inverted/Submerged Idea or Side-by-Side) */}
                    {/* User asked to "Show Mount Everest flipped upside down inside the Mariana Trench to visualize the gap" */}
                    <div className="relative flex flex-col items-center group z-10">
                        <div className="absolute -top-12 text-center w-64">
                            <p className="font-bold text-lg">Mt. Everest</p>
                            <p className="opacity-75 text-sm">8,848m</p>
                        </div>
                        {/* Mountain Graphic */}
                        <div
                            className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[500px] border-b-gray-400 opacity-80"
                            style={{ filter: "drop-shadow(0 0 10px rgba(0,0,0,0.5))" }}
                        ></div>
                    </div>

                    {/* Mariana Trench Depth Marker */}
                    <div className="relative flex flex-col items-center z-10 h-full justify-end">
                        <div className="w-1 border-l-2 border-dashed border-white/30 h-full absolute top-0"></div>

                        {/* Marker at Everest Height */}
                        <div className="absolute bottom-[500px] left-4 flex items-center gap-2 whitespace-nowrap">
                            <div className="w-4 h-0.5 bg-white"></div>
                            <span className="text-sm opacity-75">Everest Peak</span>
                        </div>

                        {/* Gap Visual */}
                        <div className="absolute top-0 right-4 w-48 text-right">
                            <p className="text-orange font-bold text-2xl">2,000m+ Gap</p>
                            <p className="text-sm text-gray-300">Even if Everest were placed here, the peak would still be 2km underwater.</p>
                        </div>

                        <div className="bg-ocean-blue px-6 py-3 rounded-lg text-center mt-4 shadow-lg shadow-ocean-blue/20">
                            <p className="font-bold text-xl">Mariana Trench</p>
                            <p className="text-sm">10,994m (Challenger Deep)</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Zone 3: The Midnight Zone (Bathypelagic) 1000m-4000m */}
            <div className="h-[80vh] flex items-center justify-center text-white bg-black/20">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-navy-light p-4 rounded-xl border border-white/10">
                                <p className="font-bold text-lg text-orange">Anglerfish</p>
                                <p className="text-xs text-gray-400 mt-1">Uses a bioluminescent lure to attract prey in total darkness.</p>
                            </div>
                            <div className="bg-navy-light p-4 rounded-xl border border-white/10">
                                <p className="font-bold text-lg text-orange">Giant Squid</p>
                                <p className="text-xs text-gray-400 mt-1">Can grow up to 13m long and battle sperm whales.</p>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <span className="text-sm font-mono border border-white/30 px-2 py-1 rounded mb-4 inline-block">1000m - 4000m</span>
                        <h2 className="text-4xl font-bold mb-4">The Midnight Zone</h2>
                        <p className="text-lg opacity-80 leading-relaxed">
                            Pitch black. The only light comes from the creatures themselves. The water pressure here is immense—crushing enough to pulverize a human instantly. Yet, life thrives.
                        </p>
                        <div className="mt-8 p-4 bg-orange/10 border border-orange/30 rounded-lg inline-block">
                            <p className="text-orange font-bold text-lg">Pressure: 5,800 psi</p>
                            <p className="text-sm text-orange/80">Like an elephant standing on your thumb.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Zone 4 & 5: Abyss & Hadal (4000m+) */}
            <div className="min-h-screen flex items-center justify-center text-white pb-20">
                <div className="container mx-auto px-6 text-center max-w-3xl">
                    <span className="text-sm font-mono border border-white/30 px-2 py-1 rounded mb-4 inline-block text-red-400 border-red-400/30">6000m - 11000m</span>
                    <h2 className="text-5xl md:text-7xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-b from-gray-200 to-gray-600">The Hadal Zone</h2>
                    <p className="text-xl opacity-70 mb-12">
                        Named after Hades, the underworld. This is the domain of the trench. Few expeditions have ever reached the absolute bottom of Challenger Deep.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 text-left">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                            <h3 className="text-xl font-bold mb-2">Why it matters?</h3>
                            <p className="text-gray-400 text-sm">The deep ocean regulates Earth's climate by storing vast amounts of carbon and heat. Understanding it is key to predicting climate change.</p>
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                            <h3 className="text-xl font-bold mb-2">New Medicines</h3>
                            <p className="text-gray-400 text-sm">Organisms here have unique chemical defenses that are being studied for new antibiotics and cancer treatments.</p>
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                            <h3 className="text-xl font-bold mb-2">Plastic Limits</h3>
                            <p className="text-gray-400 text-sm">Even here, at the deepest point on Earth, scientists have found single-use plastic bags. A sobering reminder of our impact.</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
