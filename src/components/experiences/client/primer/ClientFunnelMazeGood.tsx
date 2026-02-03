import { motion } from "framer-motion";
import { useState } from "react";

interface ClientFunnelMazeGoodProps {
    onComplete: () => void;
}

export const ClientFunnelMazeGood = ({ onComplete }: ClientFunnelMazeGoodProps) => {
    const [query, setQuery] = useState("");
    const [showResults, setShowResults] = useState(false);

    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="text-center space-y-4 mb-12">
                <div className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold tracking-widest text-green-400 font-mono mb-4">
                    THE FIX: FINDABILITY
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-light text-white">
                    Seek and ye shall Find.
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Smart search. Visible menus. <br />
                    The customer wants to solve a problem. Let them.
                </p>
            </div>

            <div className="relative max-w-4xl mx-auto h-[500px] bg-white border-8 border-gray-800 rounded-xl overflow-hidden shadow-2xl relative text-black flex flex-col">

                {/* Header - USEFUL */}
                <div className="border-b px-8 py-6 flex items-center gap-8 bg-white shadow-sm z-20">
                    <div className="font-bold text-xl tracking-tighter">HELP CENTER</div>

                    {/* VISIBLE LINKS - No Sandwich Menu */}
                    <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
                        <span className="cursor-pointer hover:text-indigo-600">Shipping</span>
                        <span className="cursor-pointer hover:text-indigo-600 text-indigo-600 font-bold bg-indigo-50 px-3 py-1 rounded-full">Returns & rRefunds</span>
                        <span className="cursor-pointer hover:text-indigo-600">Payments</span>
                        <span className="cursor-pointer hover:text-indigo-600">FAQ</span>
                    </div>

                    {/* SMART SEARCH BAR */}
                    <div className="flex-1 max-w-md ml-auto relative">
                        <input
                            type="text"
                            placeholder="How can we help?"
                            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                if (e.target.value.length > 2) setShowResults(true);
                            }}
                        />
                        <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>

                        {/* AUTOCOMPLETE RESULTS */}
                        {showResults && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border overflow-hidden"
                            >
                                <div className="p-2">
                                    <div
                                        onClick={onComplete}
                                        className="p-3 hover:bg-indigo-50 rounded-lg cursor-pointer flex items-center justify-between group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">📦</div>
                                            <div>
                                                <div className="font-bold text-sm group-hover:text-indigo-700">How do I return an item?</div>
                                                <div className="text-xs text-gray-500">Refunds & Exchanges • 2 min read</div>
                                            </div>
                                        </div>
                                        <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
                                    </div>

                                    <div className="p-3 hover:bg-indigo-50 rounded-lg cursor-pointer flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">💸</div>
                                            <div>
                                                <div className="font-bold text-sm">Check Refund Status</div>
                                                <div className="text-xs text-gray-500">Track Request</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-gray-50 p-8 grid grid-cols-3 gap-8">
                    <div className="col-span-2 space-y-4">
                        <h1 className="text-3xl font-bold text-gray-900">Returns & Refunds</h1>
                        <p className="text-gray-600 leading-relaxed">
                            We want you to love your purchase. If you don't, we've made returns easy.
                            You have 30 days to return an item for a full refund.
                        </p>
                        <button
                            onClick={onComplete}
                            className="bg-black text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800"
                        >
                            Start a Return
                        </button>
                    </div>
                    <div className="bg-white p-6 rounded-xl border shadow-sm h-fit">
                        <h3 className="font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-indigo-600">
                            <li>• Return Policy</li>
                            <li>• Print Label</li>
                            <li>• Find Drop-off Location</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
