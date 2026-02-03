import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface ClientFunnelChaosProps {
    onComplete: () => void;
}

export const ClientFunnelChaos = ({ onComplete }: ClientFunnelChaosProps) => {
    const [bounced, setBounced] = useState(false);
    const [timeLeft, setTimeLeft] = useState(5);

    // High Traffic Counter (Fake metric to mislead)
    const [traffic, setTraffic] = useState(1420);

    useEffect(() => {
        const interval = setInterval(() => {
            setTraffic(prev => prev + Math.floor(Math.random() * 5));
        }, 500);
        return () => clearInterval(interval);
    }, []);

    const handleBounce = () => {
        setBounced(true);
        setTimeout(onComplete, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="text-center space-y-4 mb-12">
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-indigo-300 font-mono mb-4">
                    SCENARIO 2: THE CHAOS
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-light text-white">
                    The Vanity Metric Trap
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    "Look at all this traffic! We must be doing great!" <br />
                    <span className="text-red-400">Spoiler: They are all leaving in 3 seconds.</span>
                </p>
            </div>

            <div className="relative max-w-4xl mx-auto border-8 border-gray-800 rounded-xl overflow-hidden shadow-2xl bg-white text-black h-[600px] flex flex-col">

                {/* Dashboard Overlay (The Client's View) */}
                <div className="absolute top-4 right-4 z-50 bg-black/80 backdrop-blur text-white p-4 rounded-lg shadow-xl border border-green-500/30">
                    <div className="text-[10px] uppercase font-bold text-gray-400">Live Traffic</div>
                    <div className="text-2xl font-mono text-green-400 flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        {traffic.toLocaleString()}
                    </div>
                </div>

                {/* The CLEAR 'Bounce' Button (User's Reaction) */}
                {!bounced && (
                    <div className="absolute bottom-8 right-8 z-50">
                        <motion.button
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1.1 }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            onClick={handleBounce}
                            className="bg-red-600 text-white px-8 py-4 rounded-full font-bold shadow-2xl hover:bg-red-700 border-4 border-white"
                        >
                            I'm Overwhelmed (Leave) 🚪
                        </motion.button>
                        <p className="text-center text-xs font-bold bg-white/80 p-1 mt-2 rounded">USER ACTION</p>
                    </div>
                )}

                {/* The Chaous UI */}
                <div className={`flex-1 overflow-y-scroll relative ${bounced ? 'blur-md grayscale transition duration-1000' : ''}`}>

                    {/* Header - Too cluttered */}
                    <div className="bg-blue-900 text-white p-2 text-center text-xs font-bold animate-pulse">
                        🚨 FLASH SALEENDS IN 00:15:00!! 🚨
                    </div>
                    <div className="border-b p-4 flex justify-between items-center bg-white sticky top-0 z-10">
                        <div className="font-serif text-2xl font-bold italic text-red-600">MEGASTORE</div>
                        <div className="hidden md:flex gap-2 text-[10px] font-bold text-gray-600">
                            <span className="border p-1">NEW</span>
                            <span className="border p-1">HOT</span>
                            <span className="border p-1 bg-yellow-300">SALE</span>
                            <span className="border p-1">MEN</span>
                            <span className="border p-1">WOMEN</span>
                            <span className="border p-1">KIDS</span>
                            <span className="border p-1">HOME</span>
                            <span className="border p-1">PETS</span>
                        </div>
                    </div>

                    {/* Hero Carousel - Too fast & noisy */}
                    <div className="bg-gray-100 h-64 relative overflow-hidden flex items-center justify-center p-8 text-center bg-[url('https://via.placeholder.com/800x400?text=Busy+Background')] bg-cover">
                        <div className="bg-white/90 p-6 rounded-xl shadow-lg transform rotate-[-2deg]">
                            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                                BUY 1 GET 5 FREE*
                            </h1>
                            <p className="text-[10px] text-gray-500 my-2">*Conditions apply. Min spend $500. New customers only.</p>
                            <button className="bg-red-500 text-white px-6 py-2 rounded font-bold text-sm animate-bounce">
                                CLAIM NOW !!!
                            </button>
                        </div>
                    </div>

                    {/* Popups & Banners (Simulated) */}
                    <motion.div
                        initial={{ x: 300 }} animate={{ x: 0 }}
                        className="absolute top-40 right-0 bg-yellow-400 p-2 text-xs font-bold shadow-lg z-20 w-48 rotate-[-5deg]"
                    >
                        Someone in Omaha just bought socks!
                    </motion.div>

                    <motion.div
                        initial={{ x: -300 }} animate={{ x: 0 }} transition={{ delay: 0.5 }}
                        className="absolute bottom-20 left-4 bg-blue-600 text-white p-4 rounded-lg shadow-xl z-20 w-64"
                    >
                        <h4 className="font-bold">Allow Notifications?</h4>
                        <div className="flex gap-2 mt-2">
                            <button className="bg-white text-blue-600 px-2 py-1 text-xs rounded">Block</button>
                            <button className="bg-blue-800 px-2 py-1 text-xs rounded">Allow</button>
                        </div>
                    </motion.div>

                    {/* Content Grid - Overwhelming */}
                    <div className="grid grid-cols-3 gap-1 p-2">
                        {[...Array(9)].map((_, i) => (
                            <div key={i} className="aspect-square bg-gray-100 border p-2 flex flex-col justify-end relative">
                                <div className="absolute top-0 right-0 bg-red-500 text-white text-[8px] px-1 font-bold">SALE</div>
                                <div className="text-[8px] font-bold truncate">Super Amazing Product {i + 1}</div>
                                <div className="text-[8px] text-gray-500 line-through">$100</div>
                                <div className="text-xs font-bold text-red-600">$9.99</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bounced Overlay */}
                {bounced && (
                    <div className="absolute inset-0 z-[60] flex items-center justify-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-red-600 text-white p-8 rounded-3xl shadow-2xl text-center max-w-md mx-4"
                        >
                            <div className="text-6xl mb-4">🚪🏃💨</div>
                            <h2 className="text-3xl font-bold mb-2">Metrics Update</h2>
                            <div className="grid grid-cols-2 gap-4 mt-6 text-left bg-black/20 p-4 rounded-xl">
                                <div>
                                    <div className="text-xs opacity-70">Footfall</div>
                                    <div className="text-2xl font-mono">1,452</div>
                                </div>
                                <div>
                                    <div className="text-xs opacity-70">Bounce Rate</div>
                                    <div className="text-2xl font-mono text-white font-bold">98.2%</div>
                                </div>
                            </div>
                            <p className="mt-4 text-sm opacity-90">
                                High Footfall + Zero Clarity = <br /><strong>Zero Revenue</strong>.
                            </p>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};
