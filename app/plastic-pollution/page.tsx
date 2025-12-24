"use client";

import { useState } from "react";
import { Trash2, Sun, Recycle, CheckCircle2, ChevronRight, Globe, AlertOctagon } from "lucide-react";
import { Modal } from "@/components/Modal";

export default function PlasticPollutionPage() {
    const [isChecklistOpen, setIsChecklistOpen] = useState(false);

    const cards = [
        {
            icon: <Globe size={40} className="text-blue-500" />,
            title: "Global Impact",
            desc: "8 million tons of plastic enter our oceans every year. That's equivalent to dumping a garbage truck of plastic into the ocean every minute."
        },
        {
            icon: <Trash2 size={40} className="text-red-500" />,
            title: "Deep Waste",
            desc: "Plastic bags have been discovered at depths of 11km in the Mariana Trench, persisting for centuries where no light reaches."
        },
        {
            icon: <Sun size={40} className="text-orange" />,
            title: "Microplastics",
            desc: "Sunlight photodegrades plastic into microparticles. These toxins bind with waterborne chemicals and become concentrated poison."
        },
        {
            icon: <Recycle size={40} className="text-green-500" />,
            title: "The Toxic Loop",
            desc: "Fish mistake plastics for food. These accumulated toxins move up the food chain, eventually returning to human plates."
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-16 bg-white dark:bg-navy transition-colors duration-500">
            {/* Header / Intro */}
            <div className="container mx-auto px-6 mb-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium mb-4">
                    <AlertOctagon size={16} />
                    <span>Planetary Emergency</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                    The <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">Plastic Crisis</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Designed to last forever, used for minutes, thrown away for eternity. The journey of a single piece of plastic tells the story of our environment's biggest challenge.
                </p>
            </div>

            <div className="container mx-auto px-6">

                {/* Main Content Sections */}
                <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">The Journey of a Bottle</h2>
                        <div className="prose dark:prose-invert text-gray-600 dark:text-gray-300">
                            <p>
                                It starts with oil extraction and refining, a process that releases massive amounts of greenhouse gases. Once manufactured into a bottle, filled with water, and shipped across the globe, it lands in a consumer's hand.
                            </p>
                            <p>
                                The average usage time: <strong>12 minutes</strong>.
                            </p>
                            <p>
                                After being discarded, if it isn't one of the 9% of plastics actually recycled, it likely ends up in a landfill or the environment. Rain washes it into storm drains, then rivers, and finally the ocean. There, it joins one of the five massive "gyres"—swirling vortexes of garbage, the largest of which is three times the size of France.
                            </p>
                        </div>
                    </div>

                    {/* Visual Placeholder for Journey */}
                    <div className="relative h-80 bg-gray-100 dark:bg-navy-light rounded-2xl overflow-hidden flex items-center justify-center p-8 border border-gray-200 dark:border-gray-700">
                        {/* Simple timeline visual */}
                        <div className="w-full flex justify-between items-center relative z-10">
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-white dark:bg-navy rounded-full shadow-lg mb-2">🏭</div>
                                <span className="text-xs font-bold text-gray-500">Factory</span>
                            </div>
                            <div className="h-1 flex-1 bg-gradient-to-r from-gray-300 to-blue-300 mx-2"></div>
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-white dark:bg-navy rounded-full shadow-lg mb-2">🥤</div>
                                <span className="text-xs font-bold text-gray-500">Using</span>
                            </div>
                            <div className="h-1 flex-1 bg-gradient-to-r from-blue-300 to-green-300 mx-2"></div>
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-white dark:bg-navy rounded-full shadow-lg mb-2">🗑️</div>
                                <span className="text-xs font-bold text-gray-500">Waste</span>
                            </div>
                            <div className="h-1 flex-1 bg-gradient-to-r from-green-300 to-blue-600 mx-2"></div>
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-white dark:bg-navy rounded-full shadow-lg mb-2">🌊</div>
                                <span className="text-xs font-bold text-gray-500">Ocean</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid Cards */}
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Key Impacts</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {cards.map((card, idx) => (
                        <div
                            key={idx}
                            className="bg-gray-50 dark:bg-navy-light p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300 group"
                        >
                            <div className="bg-white dark:bg-navy w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-ocean-blue transition-colors text-gray-900 dark:text-white">{card.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                {card.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Microplastics Section - Detailed */}
                <div className="bg-blue-50 dark:bg-navy-light p-8 md:p-12 rounded-3xl mb-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">The Invisible Threat: Microplastics</h2>
                        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                            Plastics never truly go away; they just break down into smaller pieces. <strong>Microplastics</strong> are particles smaller than 5mm, often invisible to the naked eye. They have permeated every corner of the planet, from the top of Mount Everest to the depths of the Mariana Trench, and even into human blood.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                            These particles act as sponges for toxic chemicals in the water. When marine life ingests them, these toxins enter the food chain, biomagnifying as they move up to larger predators—and ultimately, to us.
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center bg-gradient-to-r from-ocean-blue to-teal-600 p-12 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-6">Be Part of the Solution</h2>
                        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                            We cannot clean our way out of this crisis. We must turn off the tap.
                        </p>
                        <button
                            onClick={() => setIsChecklistOpen(true)}
                            className="inline-flex items-center gap-2 bg-white text-ocean-blue px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-white/20 hover:scale-105 transition-all text-ocean-dark"
                        >
                            How You Can Help <ChevronRight />
                        </button>
                    </div>
                    {/* Background decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl -ml-16 -mb-16"></div>
                </div>

                <Modal
                    isOpen={isChecklistOpen}
                    onClose={() => setIsChecklistOpen(false)}
                    title="Your Eco-Action Checklist"
                >
                    <div className="space-y-4">
                        <p className="mb-4 text-gray-600 dark:text-gray-300">Small actions, when multiplied by millions, transform the world.</p>
                        {[
                            "Carry a reusable water bottle & coffee cup",
                            "Say no to plastic straws and cutlery",
                            "Choose loose produce (no plastic wrap)",
                            "Participate in local beach/park cleanups",
                            "Spread awareness about microplastics",
                            "Support policy changes for plastic bans"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-green-50 dark:bg-navy rounded-xl border border-green-100 dark:border-navy-light">
                                <CheckCircle2 className="text-green-600 flex-shrink-0" size={24} />
                                <span className="font-medium text-gray-800 dark:text-white">{item}</span>
                            </div>
                        ))}
                    </div>
                </Modal>
            </div>
        </div>
    );
}
