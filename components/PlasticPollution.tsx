"use client";

import { CheckCircle2, ChevronRight, Recycle, Sun, Trash2 } from "lucide-react";
import { useState } from "react";
import { Modal } from "./Modal";

export function PlasticPollution() {
    const [isChecklistOpen, setIsChecklistOpen] = useState(false);

    const cards = [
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
            title: "The Cycle",
            desc: "Fish mistake plastics for food. These accumulated toxins move up the food chain, eventually returning to human plates."
        }
    ];

    return (
        <section id="eco" className="py-24 bg-white dark:bg-navy-light text-gray-800 dark:text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-ocean-blue font-bold tracking-wider text-sm uppercase">Global Crisis</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">The Journey of Plastic</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        Every piece of plastic ever made still exists in some form. Here is how it travels from our hands to the deepest oceans.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, idx) => (
                        <div
                            key={idx}
                            className="bg-gray-50 dark:bg-navy p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-navy hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
                        >
                            <div className="bg-white dark:bg-navy-light w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-ocean-blue transition-colors">{card.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                {card.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button
                        onClick={() => setIsChecklistOpen(true)}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-ocean-blue to-ocean-dark text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-ocean-blue/50 hover:scale-105 transition-all"
                    >
                        How to Help <ChevronRight />
                    </button>
                </div>

                <Modal
                    isOpen={isChecklistOpen}
                    onClose={() => setIsChecklistOpen(false)}
                    title="Your Eco-Action Checklist"
                >
                    <div className="space-y-4">
                        <p className="mb-4 text-gray-600">Small actions, when multiplied by millions of people, can transform the world.</p>
                        {[
                            "Carry a reusable water bottle",
                            "Say no to plastic straws and cutlery",
                            "Choose products with minimal packaging",
                            "Participate in local beach/park cleanups",
                            "Spread awareness about microplastics"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-green-50 dark:bg-navy rounded-lg border border-green-100 dark:border-navy-light">
                                <CheckCircle2 className="text-green-600" size={20} />
                                <span className="font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </Modal>
            </div>
        </section>
    );
}
