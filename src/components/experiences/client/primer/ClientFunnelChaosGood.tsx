import { motion } from "framer-motion";

interface ClientFunnelChaosGoodProps {
    onComplete: () => void;
}

export const ClientFunnelChaosGood = ({ onComplete }: ClientFunnelChaosGoodProps) => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="text-center space-y-4 mb-12">
                <div className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold tracking-widest text-green-400 font-mono mb-4">
                    THE FIX: CLARITY
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-light text-white">
                    Less is More.
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Cognitive Ease sets the user at rest. <br />
                    When they are calm, they buy.
                </p>
            </div>

            <div className="relative max-w-4xl mx-auto border-8 border-gray-800 rounded-xl overflow-hidden shadow-2xl bg-white text-black h-[600px] flex flex-col">

                {/* Clean Header */}
                <div className="border-b p-6 flex justify-between items-center bg-white sticky top-0 z-10">
                    <div className="font-serif text-2xl font-bold tracking-widest">MINIMAL.</div>
                    <div className="flex gap-6 text-sm font-medium text-gray-500">
                        <span className="cursor-pointer hover:text-black">New</span>
                        <span className="cursor-pointer hover:text-black">Men</span>
                        <span className="cursor-pointer hover:text-black">Women</span>
                        <span className="cursor-pointer hover:text-black text-red-600">Sale</span>
                    </div>
                </div>

                {/* Hero Section - Serene & Clear */}
                <div className="flex-1 bg-[#f8f8f8] flex items-center justify-center p-12 relative overflow-hidden">
                    {/* Abstract clean shape */}
                    <div className="absolute right-0 top-0 w-2/3 h-full bg-[#f0f0f0] skew-x-12 translate-x-32"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 w-full max-w-3xl">
                        <div className="flex-1 space-y-6">
                            <h1 className="text-5xl font-serif leading-tight">
                                Timeless <br /> Comfort.
                            </h1>
                            <p className="text-gray-500 text-lg">
                                The new summer collection is here. <br />
                                Breathable fabrics for seamless living.
                            </p>
                            <button
                                onClick={onComplete}
                                className="bg-black text-white px-8 py-4 rounded-full font-bold text-sm tracking-widest hover:scale-105 transition-transform shadow-xl"
                            >
                                EXPLORE COLLECTION
                            </button>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="w-64 h-80 bg-white shadow-2xl rounded-2xl flex items-center justify-center text-6xl">
                                🧥
                            </div>
                        </div>
                    </div>
                </div>

                {/* No Popups. No Noise. Just Content. */}
                <div className="absolute bottom-4 left-0 right-0 text-center">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        ✅ Bounce Rate: 35% (Normal)
                    </span>
                </div>
            </div>
        </div>
    );
};
