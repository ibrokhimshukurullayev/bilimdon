"use client";

import { useState } from "react";
import { Mic, Volume2, AlertTriangle, XCircle } from "lucide-react";
import { Modal } from "./Modal";

export function HeroHealth() {
    const [modalContent, setModalContent] = useState<{ title: string; content: React.ReactNode } | null>(null);
    const [showAd, setShowAd] = useState(true);

    const openModal = (type: "hearing" | "tinnitus") => {
        if (type === "hearing") {
            setModalContent({
                title: "Hearing Loss Explained",
                content: (
                    <div className="space-y-4">
                        <p>
                            <strong>Noise-Induced Hearing Loss (NIHL)</strong> is the only type of hearing loss that is completely preventable.
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Caused by prolonged exposure to sounds &gt; 85 decibels.</li>
                            <li>Damage to hair cells in the cochlea is permanent.</li>
                            <li>Early signs: Difficulty understanding speech in noisy places.</li>
                        </ul>
                        <div className="bg-ocean-blue/10 p-4 rounded-lg">
                            <p className="text-sm font-semibold text-ocean-dark">
                                Did you know? Earbuds sit closer to the eardrum, increasing volume by up to 9dB effectively.
                            </p>
                        </div>
                    </div>
                ),
            });
        } else {
            setModalContent({
                title: "Understanding Tinnitus",
                content: (
                    <div className="space-y-4">
                        <p>
                            <strong>Tinnitus</strong> is the perception of noise or ringing in the ears when no external sound is present.
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Common causes: Loud noise exposure, earwax blockage, stress.</li>
                            <li>It can be temporary or chronic.</li>
                            <li>Jaw issues (TMJ) can also trigger it.</li>
                        </ul>
                        <div className="bg-orange/10 p-4 rounded-lg">
                            <p className="text-sm font-semibold text-orange">
                                Tip: The 60/60 Rule. Listen at no more than 60% volume for no more than 60 minutes at a time.
                            </p>
                        </div>
                    </div>
                ),
            });
        }
    };

    return (
        <section id="health" className="relative min-h-screen pt-24 pb-16 flex items-center bg-gradient-to-br from-gray-50 to-blue-50 dark:from-navy dark:to-navy-light overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-ocean-blue/5 skew-x-12 transform origin-top-right" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
                {/* Main Content */}
                <div className="lg:w-2/3 space-y-8 animate-in slide-in-from-left-10 duration-700">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-ocean-blue text-sm font-medium">
                        <Volume2 size={16} />
                        <span>Audio Safety Awareness</span>
                    </div>

                    <h1 className="text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-tight">
                        Protect Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-blue to-teal-400">
                            Auditory World
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                        Modern headphones offer immersive sound, but at what cost?
                        Prolonged exposure can lead to irreversible conditions like{" "}
                        <button
                            onClick={() => openModal("hearing")}
                            className="text-ocean-blue font-bold hover:underline decoration-2 underline-offset-4 cursor-pointer"
                        >
                            Hearing Loss
                        </button>{" "}
                        and{" "}
                        <button
                            onClick={() => openModal("tinnitus")}
                            className="text-ocean-blue font-bold hover:underline decoration-2 underline-offset-4 cursor-pointer"
                        >
                            Tinnitus
                        </button>.
                        Understanding the risks is the first step to preservation.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <div className="flex items-center gap-3 p-4 bg-white dark:bg-navy-light shadow-sm rounded-xl border border-gray-100 dark:border-gray-800">
                            <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                                <AlertTriangle size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Safe Limit</p>
                                <p className="font-bold text-gray-800 dark:text-gray-200">85 dB (8 hours)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white dark:bg-navy-light shadow-sm rounded-xl border border-gray-100 dark:border-gray-800">
                            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                <Mic size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Recommended</p>
                                <p className="font-bold text-gray-800 dark:text-gray-200">Noise Canceling</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Deceptive Ad Card */}
                <div className="lg:w-1/3 relative flex justify-center lg:justify-end">
                    {showAd && (
                        <div className="relative w-72 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-1 shadow-2xl transform hover:scale-105 transition-transform duration-300 animate-pulse-slow">
                            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 h-full text-center relative overflow-hidden">
                                <button
                                    onClick={() => setShowAd(false)}
                                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle size={18} />
                                </button>
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-red-500 animate-loading-bar" />

                                <div className="mb-4 text-5xl flex justify-center animate-bounce">
                                    🎧
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                    CONGRATULATIONS!
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
                                    You've been selected to win a FREE pair of premium wireless earbuds!
                                </p>
                                <button
                                    onClick={() => {
                                        alert("Digital Literacy Check: This is how phishing attempts look! Always check URLs and offers that seem too good to be true.");
                                    }}
                                    className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg shadow-lg mb-4 animate-pulse"
                                >
                                    CLAIM NOW
                                </button>
                                <p className="text-xs text-gray-400 border-t border-gray-100 pt-3">
                                    *Digital Literacy Test: Recognizing deceptive patterns online.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <Modal
                isOpen={!!modalContent}
                onClose={() => setModalContent(null)}
                title={modalContent?.title || ""}
            >
                {modalContent?.content}
            </Modal>
        </section>
    );
}
