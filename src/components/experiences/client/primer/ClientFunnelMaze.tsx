import { motion } from "framer-motion";
import { useState } from "react";

interface ClientFunnelMazeProps {
    onComplete: () => void;
}

export const ClientFunnelMaze = ({ onComplete }: ClientFunnelMazeProps) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
    const [frustration, setFrustration] = useState(0);

    const checkReturnParam = (section: string) => {
        if (section === "Returns") return; // Ideal world

        // Real world: It's hidden
        setFrustration(prev => prev + 1);

        if (frustration > 1) {
            // After 2 fails, give up
            handleGivingUp();
        }
    };

    const handleGivingUp = () => {
        setTimeout(onComplete, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="text-center space-y-4 mb-12">
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-indigo-300 font-mono mb-4">
                    SCENARIO 3: THE MAZE
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-light text-white">
                    The "Where is it?" Loop
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    The user wants to trust you. They just need to find the <strong>Return Policy</strong>.
                </p>
            </div>

            <div className="relative max-w-4xl mx-auto h-[500px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col text-black border-4 border-gray-800">
                {/* Header */}
                <div className="bg-white border-b border-gray-100 p-4 flex justify-between items-center z-20 relative">
                    <div className="font-bold text-xl tracking-tighter">LUXE.</div>

                    {/* Desktop Menu (The Joke: It's a hamburger even on desktop, or bad categories) */}
                    <div className="hidden md:flex gap-6 text-sm font-medium text-gray-500">
                        <span className="hover:text-black cursor-pointer" onClick={() => checkReturnParam("Collections")}>Collections</span>
                        <span className="hover:text-black cursor-pointer" onClick={() => checkReturnParam("World")}>World of Luxe</span>
                        <span className="hover:text-black cursor-pointer" onClick={() => checkReturnParam("Journal")}>Journal</span>
                    </div>

                    {/* Search / Menu Icons */}
                    <div className="flex gap-4">
                        <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 hover:bg-gray-100 rounded-full">
                            <div className="space-y-1">
                                <span className={`block w-5 h-0.5 bg-black transition-transform ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
                                <span className={`block w-5 h-0.5 bg-black transition-opacity ${menuOpen ? "opacity-0" : ""}`}></span>
                                <span className={`block w-5 h-0.5 bg-black transition-transform ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mega Menu Overlay */}
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-16 left-0 right-0 bg-white shadow-xl z-10 p-8 grid grid-cols-4 gap-8 border-t"
                    >
                        <div>
                            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-gray-400">Shop</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("New")}>New Arrivals</li>
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Best")}>Best Sellers</li>
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Sale")}>Archived Sale</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-gray-400">Discover</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Story")}>Our Story</li>
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Sustain")}>Sustainability</li>
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Careers")}>Careers</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-gray-400">Support</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                {/* The Trap: These are wrong */}
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("FAQ")}>FAQ</li>
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Contact")}>Contact Us</li>
                                <li className="cursor-pointer hover:text-black" onClick={() => checkReturnParam("Size")}>Size Guide</li>
                                {/* "Returns" is missing or buried */}
                            </ul>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-xs font-bold mb-2">Need Help?</p>
                            <p className="text-[10px] text-gray-500 mb-2">Chat with our bot.</p>
                            <button className="w-full py-2 bg-black text-white text-xs rounded">Start Chat</button>
                        </div>
                    </motion.div>
                )}

                {/* Main Content */}
                <div className="flex-1 bg-gray-50 flex items-center justify-center p-8 text-center">
                    {frustration === 0 && (
                        <div className="space-y-4">
                            <h1 className="text-4xl font-serif">Timeless Elegance</h1>
                            <button className="px-8 py-3 bg-black text-white text-sm">Shop Now</button>
                        </div>
                    )}
                    {frustration === 1 && (
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-red-500 font-bold text-xl">
                            "Where is the Return Policy?!" <div className="text-sm text-gray-500 font-normal mt-2">(User is searching...)</div>
                        </motion.div>
                    )}
                    {frustration > 1 && (
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-center">
                            <div className="text-6xl mb-4">🤯</div>
                            <div className="text-2xl font-bold mb-2">Forget it.</div>
                            <div className="text-sm text-gray-500">I'm not buying if I can't return it.</div>
                        </motion.div>
                    )}
                </div>

            </div>
        </div>
    );
};
