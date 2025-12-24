"use client";

import { useState } from "react";
import { Mic, Volume2, AlertTriangle, XCircle, Info, Activity } from "lucide-react";
import { Modal } from "@/components/Modal";

export default function EarHealthPage() {
    const [modalContent, setModalContent] = useState<{ title: string; content: React.ReactNode } | null>(null);
    const [showAd, setShowAd] = useState(true);

    const openModal = (type: "hearing" | "tinnitus" | "practices") => {
        if (type === "hearing") {
            setModalContent({
                title: "Noise-Induced Hearing Loss (NIHL)",
                content: (
                    <div className="space-y-4">
                        <p>
                            <strong>Mechanics of Damage:</strong> Inside your inner ear (cochlea), there are thousands of tiny hair cells responsible for converting sound waves into electrical signals for the brain. Loud noises can overwork these hair cells, causing them to die. Once these cells are destroyed, they never grow back.
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Immediate Damage:</strong> Extensive exposure to extremely loud impulsive sounds (like an explosion) can rupture the eardrum or damage the bones in the middle ear.</li>
                            <li><strong>Gradual Damage:</strong> Continuous exposure to loud sounds (like music through headphones at max volume) causes slow, painless, and often unnoticeable deterioration until it is too late.</li>
                        </ul>
                        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-800">
                            <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                                Warning Sign: If you have to shout to be heard by someone an arm's length away, the noise is likely hazardous.
                            </p>
                        </div>
                    </div>
                ),
            });
        } else if (type === "tinnitus") {
            setModalContent({
                title: "Tinnitus: The Phantom Sound",
                content: (
                    <div className="space-y-4">
                        <p>
                            Tinnitus is the medical term for "ringing in the ears." It is not a disease itself, but a symptom of an underlying condition, such as age-related hearing loss, ear injury, or a circulatory system disorder.
                        </p>
                        <p>
                            For the digital generation, the most common culprit is <strong>Noise-Induced Hearing Loss</strong>. When the delicate hair cells in the cochlea are damaged, they can "leak" random electrical signals to your brain, which your brain interprets as sound.
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Stress Loop:</strong> Tinnitus can cause stress, and stress can worsen tinnitus, creating a vicious cycle.</li>
                            <li><strong>Prevention:</strong> Protecting your hearing now is the only way to prevent tinnitus caused by noise exposure later.</li>
                        </ul>
                    </div>
                ),
            });
        } else {
            setModalContent({
                title: "Safe Listening Practices",
                content: (
                    <div className="space-y-4">
                        <p>Follow these rules to keep your ears safe in a digital world:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>The 60/60 Rule:</strong> Listen at no more than 60% of the maximum volume for no more than 60 minutes at a time.</li>
                            <li><strong>Use Noise-Canceling Headphones:</strong> These allow you to listen at lower volumes by blocking out background noise.</li>
                            <li><strong>Earplugs at Concerts:</strong> Modern high-fidelity earplugs reduce volume without muffling the sound quality.</li>
                            <li><strong>Take Breaks:</strong> Give your ears time to recover after exposure to loud environments.</li>
                        </ul>
                    </div>
                ),
            });
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-navy transition-colors duration-500">
            {/* Header / Intro */}
            <div className="container mx-auto px-6 mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-ocean-blue text-sm font-medium mb-4">
                    <Activity size={16} />
                    <span>Digital Health Module</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                    The Digital <span className="text-ocean-blue">Ear</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
                    In an era of constant connectivity, our ears are under siege. From earbuds to city traffic, the auditory landscape has changed drastically. Understanding the biology of hearing is the first step to protecting it.
                </p>
            </div>

            <div className="container mx-auto px-6 grid lg:grid-cols-3 gap-12">
                {/* Main Content Column */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Article Section 1 */}
                    <div className="bg-white dark:bg-navy-light p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">The Hidden Danger of Digital Audio</h2>
                        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-4">
                            <p>
                                The human ear evolved to detect the snap of a twig or the rustle of leaves—subtle cues essential for survival. It was not designed for the sustained, high-decibel output of modern audio devices. When you insert earbuds, you are essentially bypassing the ear's natural sound-filtering shape and delivering pressurized sound waves directly to the eardrum.
                            </p>
                            <p>
                                Many smartphones can generate sounds up to 105 to 110 decibels. At maximum volume, hearing damage can occur in as little as <strong>5 minutes</strong>. This damage accumulates over time. You might not notice it today, but the "muffled" hearing you experience after a concert is a sign of temporary threshold shift—a warning that your ears have been traumatized.
                            </p>
                        </div>
                        <button
                            onClick={() => openModal("hearing")}
                            className="mt-6 inline-flex items-center gap-2 text-ocean-blue font-bold hover:underline decoration-2 underline-offset-4"
                        >
                            <Info size={18} /> Learn about the Mechanics of Damage
                        </button>
                    </div>

                    {/* Noise Scale Visual */}
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-navy-light dark:to-navy p-8 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-100 text-ocean-blue rounded-lg">
                                <Volume2 size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Decibel Scale & Risk</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="relative pt-6">
                                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-600" />
                                </div>
                                {/* Markers */}
                                <div className="absolute top-0 left-[10%] -ml-4 text-xs font-bold text-gray-500">
                                    <span className="block mb-1">Leaves</span> 20dB
                                </div>
                                <div className="absolute top-0 left-[40%] -ml-4 text-xs font-bold text-gray-500">
                                    <span className="block mb-1">Convo</span> 60dB
                                </div>
                                <div className="absolute top-0 left-[70%] -ml-4 text-xs font-bold text-orange-600">
                                    <span className="block mb-1">Traffic</span> 85dB
                                </div>
                                <div className="absolute top-0 left-[95%] -ml-4 text-xs font-bold text-red-600">
                                    <span className="block mb-1">Concert</span> 110dB+
                                </div>
                            </div>
                            <p className="text-sm text-center text-gray-500 pt-2">
                                Prolonged exposure above 85dB requires hearing protection.
                            </p>
                        </div>
                    </div>

                    {/* Article Section 2 */}
                    <div className="bg-white dark:bg-navy-light p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Tinnitus & The Cost of Silence</h2>
                        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-4">
                            <p>
                                Imagine a high-pitched whine that never stops. It's there when you work, when you talk to friends, and most hauntingly, when you try to sleep. This is Tinnitus. For millions of young people, it is becoming a new normal—a constant reminder of past noise exposure.
                            </p>
                            <p>
                                While there is currently no cure for tinnitus, management strategies exist. However, the psychological toll can be immense, leading to anxiety, sleep disturbance, and concentration issues. The best specific "treatment" is simply not damaging the ears in the first place.
                            </p>
                        </div>
                        <div className="flex gap-4 mt-6">
                            <button
                                onClick={() => openModal("tinnitus")}
                                className="inline-flex items-center gap-2 text-ocean-blue font-bold hover:underline decoration-2 underline-offset-4"
                            >
                                <Info size={18} /> Deep Dive: Tinnitus
                            </button>
                            <button
                                onClick={() => openModal("practices")}
                                className="inline-flex items-center gap-2 text-green-600 font-bold hover:underline decoration-2 underline-offset-4"
                            >
                                <CheckCircle size={18} /> Safe Habits
                            </button>
                        </div>
                    </div>

                </div>

                {/* Sidebar Column */}
                <div className="space-y-8">
                    {/* Interactive Checklist Sidebar */}
                    <div className="bg-ocean-blue text-white p-6 rounded-2xl shadow-lg">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Mic /> Daily Check
                        </h3>
                        <ul className="space-y-3 text-blue-50">
                            <li className="flex items-start gap-2">
                                <input type="checkbox" className="mt-1 rounded text-orange focus:ring-orange" />
                                <span>I used volume limits on my phone.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <input type="checkbox" className="mt-1 rounded text-orange focus:ring-orange" />
                                <span>I took a 10-minute quiet break today.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <input type="checkbox" className="mt-1 rounded text-orange focus:ring-orange" />
                                <span>I can hear clearly without ringing.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Phishing Simulation Ad */}
                    {showAd && (
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                            <div className="relative bg-white dark:bg-gray-900 rounded-lg p-6 shadow-xl leading-none flex flex-col items-center text-center">
                                <button
                                    onClick={() => setShowAd(false)}
                                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle size={18} />
                                </button>

                                <span className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100 text-red-600 mb-4 animate-bounce">
                                    🎁
                                </span>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">WIN FREE AIRPODS PRO!</h4>
                                <p className="text-gray-600 dark:text-gray-400 text-xs mb-4">Limited time offer for lucky visitors.</p>

                                <div className="group/tooltip relative w-full">
                                    <button
                                        onClick={() => alert("Phishing Simulation: Notice the urgency and 'too good to be true' offer? This is a common tactic used by cybercriminals.")}
                                        className="w-full bg-red-600 text-white font-bold py-2 px-4 rounded hover:bg-red-700 transition-colors"
                                    >
                                        CLAIM NOW
                                    </button>

                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50">
                                        Warning: This is a phishing simulation.
                                    </div>
                                </div>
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
        </div>
    );
}

function CheckCircle({ size }: { size: number }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    );
}
