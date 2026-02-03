import { motion } from "framer-motion";
import { useState } from "react";

interface ClientFunnelTrapProps {
    onComplete: () => void;
}

export const ClientFunnelTrap = ({ onComplete }: ClientFunnelTrapProps) => {
    const [step, setStep] = useState<"cart" | "blocked" | "abandoned">("cart");

    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="text-center space-y-4 mb-12">
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-indigo-300 font-mono mb-4">
                    SCENARIO 4: THE TRAP
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-light text-white">
                    The "Forced" Relationship
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    They are ready to give you money. <br />
                    But you want their data more than their cash.
                </p>
            </div>

            <div className="relative max-w-md mx-auto aspect-[9/16] bg-white border-8 border-gray-800 rounded-[3rem] overflow-hidden shadow-2xl relative text-black">
                {/* Header */}
                <div className="bg-white border-b p-4 flex justify-between items-center z-10">
                    <div className="font-bold">Shop.</div>
                    <div className="text-xs">Cart (1)</div>
                </div>

                {/* Cart View */}
                <div className="p-6 space-y-6">
                    <div className="flex gap-4 items-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">👟</div>
                        <div>
                            <div className="font-bold">Red Runner Pro</div>
                            <div className="text-sm text-gray-500">$120.00</div>
                        </div>
                    </div>

                    <div className="border-t pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Subtotal</span>
                            <span>$120.00</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>$120.00</span>
                        </div>
                    </div>

                    <button
                        onClick={() => setStep("blocked")}
                        className="w-full py-4 bg-black text-white font-bold rounded-xl shadow-lg"
                    >
                        Checkout Now
                    </button>
                    <p className="text-[10px] text-center text-gray-400">Secure Checkout</p>
                </div>

                {/* THE TRAP (Forced Registration Popup) */}
                {step === "blocked" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-end z-20"
                    >
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            className="bg-white w-full rounded-t-3xl p-8 space-y-6"
                        >
                            <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto"></div>
                            <div className="text-center">
                                <h3 className="text-2xl font-bold mb-2">Create Account</h3>
                                <p className="text-sm text-gray-500">
                                    You must create an account to purchase.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <input type="email" placeholder="Email Address" className="w-full border p-3 rounded-lg" />
                                <input type="password" placeholder="Password (min 12 chars, 1 symbol)" className="w-full border p-3 rounded-lg" />
                                <input type="password" placeholder="Confirm Password" className="w-full border p-3 rounded-lg" />
                            </div>

                            <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg">
                                Create Account
                            </button>

                            <div className="text-center">
                                <button className="text-xs text-gray-400 hover:text-gray-600">
                                    Forgot Password?
                                </button>
                            </div>

                            {/* The fatal flaw: No "Guest Checkout" button */}

                            <button
                                onClick={() => {
                                    setStep("abandoned");
                                    setTimeout(onComplete, 1500);
                                }}
                                className="absolute top-4 right-4 text-gray-400 hover:text-black"
                            >
                                ✕
                            </button>
                        </motion.div>
                    </motion.div>
                )}

                {/* Abandoned State */}
                {step === "abandoned" && (
                    <div className="absolute inset-0 bg-black/90 z-30 flex items-center justify-center flex-col gap-4">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-6xl"
                        >
                            🛒
                        </motion.div>
                        <div className="text-white font-bold text-xl">Cart Abandoned.</div>
                        <div className="text-gray-400 text-sm">"I just wanted to buy it..."</div>
                    </div>
                )}
            </div>
        </div>
    );
};
