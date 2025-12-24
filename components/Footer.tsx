import { Github, Instagram, Send, Youtube } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-navy text-white pt-16 pb-8 border-t border-navy-light">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl font-bold tracking-tight">BILIMDON</span>
                        </div>
                        <p className="text-gray-400 max-w-sm">
                            Empowering digital discovery through interactive education on health, environment, and science.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-ocean-blue">Resources</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Hearing Safety</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Ocean Data</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Plastic Footprint</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-ocean-blue">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="bg-navy-light p-2 rounded-full hover:bg-ocean-blue transition-colors">
                                <Send size={20} />
                            </a>
                            <a href="#" className="bg-navy-light p-2 rounded-full hover:bg-ocean-blue transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="bg-navy-light p-2 rounded-full hover:bg-ocean-blue transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-navy-light pt-8 md:flex justify-between items-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} A. Avloniy National Research Institute. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Based on PIRLS 2021 Digital Reading Literacy Study</p>
                </div>
            </div>
        </footer>
    );
}
