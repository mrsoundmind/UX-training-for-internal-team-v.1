import { motion } from "framer-motion";
import { useState } from "react";

interface ClientFunnelTrapGoodProps {
    onComplete: () => void;
}

export const ClientFunnelTrapGood = ({ onComplete }: ClientFunnelTrapGoodProps) => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="text-center space-y-4 mb-12">
                <div className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold tracking-widest text-green-400 font-mono mb-4">
                    THE FIX: FREEDOM
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-light text-white">
                    The Guest Checkout.
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    They want to buy. Let them buy. <br />
                    You can ask for the ring *after* the date.
                </p>
            </div>

            <div className="relative max-w-md mx-auto aspect-[9/16] bg-white border-8 border-gray-800 rounded-[3rem] overflow-hidden shadow-2xl relative text-black">
                {/* Header */}
                <div className="bg-white border-b p-4 flex justify-between items-center z-10">
                    <div className="font-bold">Shop.</div>
                    <div className="text-xs">Secure Checkout</div>
                </div>

                {/* Checkout Flow */}
                <div className="p-6 space-y-6">
                    <h2 className="text-2xl font-bold">How would you like to check out?</h2>

                    {/* THE FIX: GUEST OPTION */}
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-4 border-2 border-indigo-600 bg-indigo-50 rounded-xl relative overflow-hidden cursor-pointer hover:bg-indigo-100 transition-colors"
                        onClick={onComplete}
                    >
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg text-indigo-900">Guest Checkout</h3>
                            <span className="bg-indigo-200 text-indigo-800 text-[10px] font-bold px-2 py-1 rounded">FASTEST</span>
                        </div>
                        <p className="text-sm text-indigo-700">
                            No account needed. Just email and shipping.
                        </p>
                    </motion.div>

                    <div className="relative flex items-center py-2">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">OR</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>

                    <div className="p-4 border rounded-xl opacity-60">
                        <h3 className="font-bold text-gray-700">Sign In</h3>
                        <p className="text-xs text-gray-500 mt-1">Already have an account?</p>
                    </div>

                    <div className="p-4 border rounded-xl opacity-60">
                        <h3 className="font-bold text-gray-700">Create Account</h3>
                        <p className="text-xs text-gray-500 mt-1">Save details for later.</p>
                    </div>
                </div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-8 left-0 right-0 text-center"
                >
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-xs font-bold shadow-sm">
                        🎉 Conversion Rate: +35%
                    </span>
                </motion.div>
            </div>
        </div>
    );
};
