import { HeroHealth } from "@/components/HeroHealth";
import { OceanDepth } from "@/components/OceanDepth";
import { PlasticPollution } from "@/components/PlasticPollution";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-navy transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white dark:from-navy dark:to-navy-light z-0" />
        <div className="container mx-auto px-6 relative z-10 text-center space-y-6">
          <div className="inline-block p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
            <span className="text-ocean-blue font-semibold tracking-wide uppercase text-sm">Welcome to Bilimdon</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-blue to-teal-400">Discovery</span> Center
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore the science of sound, the mysteries of the deep ocean, and the critical challenge of plastic pollution.
          </p>
        </div>
      </section>

      {/* Mega Cards Section */}
      <section className="container mx-auto px-6 py-20 -mt-32 relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1: Ear Health */}
          <a href="/ear-health" className="group relative h-96 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-ocean-blue/20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div className="space-y-4">
                <span className="text-sm font-bold uppercase tracking-wider opacity-75">Module 01</span>
                <h2 className="text-3xl font-bold group-hover:scale-105 transition-transform origin-left">The Digital Ear</h2>
                <p className="text-blue-100 line-clamp-3">
                  Discover how sound affects your cochlea, understand tinnitus, and learn safe listening habits to protect your hearing in a noisy world.
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                Explore Module <span>→</span>
              </div>
            </div>
          </a>

          {/* Card 2: Ocean Depth */}
          <a href="/ocean-depth" className="group relative h-96 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-ocean-blue/20">
            <div className="absolute inset-0 bg-gradient-to-b from-ocean-blue to-black opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div className="space-y-4">
                <span className="text-sm font-bold uppercase tracking-wider opacity-75">Module 02</span>
                <h2 className="text-3xl font-bold group-hover:scale-105 transition-transform origin-left">Ocean Depths</h2>
                <p className="text-blue-100 line-clamp-3">
                  Dive into the abyss. Compare Mount Everest to the Mariana Trench and meet the strange creatures that survive in the crushing darkness.
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                Dive Deeper <span>→</span>
              </div>
            </div>
          </a>

          {/* Card 3: Plastic Pollution */}
          <a href="/plastic-pollution" className="group relative h-96 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-ocean-blue/20">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-emerald-700 opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div className="space-y-4">
                <span className="text-sm font-bold uppercase tracking-wider opacity-75">Module 03</span>
                <h2 className="text-3xl font-bold group-hover:scale-105 transition-transform origin-left">Plastic Crisis</h2>
                <p className="text-teal-100 line-clamp-3">
                  Track the journey of a plastic bag from your city to the ocean floor. Understand microplastics and join the global solution.
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                Take Action <span>→</span>
              </div>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
