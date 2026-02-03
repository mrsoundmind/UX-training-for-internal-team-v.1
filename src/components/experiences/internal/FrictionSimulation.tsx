import { motion } from "framer-motion";
import { useState } from "react";

interface FrictionSimulationProps {
    frictionId: string;
    onComplete: () => void;
    onBack: () => void;
}

export const FrictionSimulation = ({ frictionId, onComplete, onBack }: FrictionSimulationProps) => {
    const [step, setStep] = useState<"intro" | "scenario" | "visual" | "resolution">("intro");

    // DATA MAP
    const SCENARIOS: Record<string, any> = {
        // 0. SALES - PRE-SALES (The Pitch)
        "sales_pitch": {
            role: "Sales (Pre-Sales)",
            title: "The Discovery Call",
            mission: "Establish yourself as a Trusted Advisor, not just a vendor.",
            stakes: "If you pitch too early, you sound desperate. If you diagnose first, you own the room.",
            context: "First interaction. The client mentions a vague pain point about 'efficiency'.",
            prompt: "How do you respond?",
            choices: [
                { id: "bad", text: "Interrupt: 'We have a feature for that! Let me demo the AI module.'", result: "The Feature Vomit. Client feels sold to, not heard." },
                { id: "good", text: "Pause: 'Tell me more. How does that inefficiency impact your revenue?'", result: "The Diagnosis. Client feels understood." }
            ],
            visualType: "listening_eq",
            uxValue: "User Research: The '5 Whys' technique uncovers root causes before you prescribe solutions."
        },
        // 1. SALES - CLOSING
        "yes_trap": {
            role: "Sales (Closing)",
            title: "The 'Yes' Trap",
            mission: "Close a deal that won't churn in 3 months.",
            stakes: "Selling a fantasy creates a 'Deployment Nightmare' that kills your future referrals.",
            context: "You are on a call with a limitless client. It's Q4. You need this commission.",
            prompt: "Client: 'Can we add a custom AI chatbot that learns our brand voice? We need it for launch in 2 weeks.'",
            choices: [
                { id: "bad", text: "Yes, absolutely! We can do that.", result: "Disaster. Devs quit. Launch fails." },
                { id: "good", text: "That's a complex feature. Let's blueprint it first.", result: "Success. Expectations managed." }
            ],
            visualType: "iceberg",
            uxValue: "Service Blueprinting: Mapping the backend complexity reveals the true cost of a 'Simple Yes'."
        },
        // 2. CRM
        "doormat_dynamics": {
            role: "Client Partner",
            title: "The Scope Creep",
            mission: "Protect the team from unpaid, unplanned work.",
            stakes: "Constant scope creep erodes profit margins and team morale.",
            context: "Client sends an email at 9 PM on Friday.",
            prompt: "Client: 'Hey, I just need this one tiny button changed to red. Also, can we make it pulsate? Small tweak.'",
            choices: [
                { id: "bad", text: "Sure thing! I'll ping the team now.", result: "Team Burnout. The 'tiny' tweak broke the build." },
                { id: "good", text: "I've added it to the backlog for next sprint prioritization.", result: "Respect. Process protected." } // Corrected choice text
            ],
            visualType: "timeline_burn"
        },
        // 3. STRATEGY
        "vague_north": {
            role: "Strategy",
            title: "The Vision Void",
            mission: "Define a clear product direction to guide the team.",
            stakes: "Without a North Star, the team builds fragmented, useless features.",
            context: "Kickoff meeting for a new Pet Food App.",
            prompt: "CEO asks: 'What is our north star for this product?'",
            choices: [
                { id: "bad", text: "We want to be the Uber of Dog Food.", result: "Confusion. Team builds random map features." },
                { id: "good", text: "Decrease re-order friction by 50% for senior pet owners.", result: "Clarity. Team builds 'One-Click Reorder'." }
            ],
            visualType: "target_focus"
        },
        // ... (Other scenarios remain unchanged, can update later)
        // 4. BA
        "traceability_gap": {
            role: "Business Analyst",
            title: "The Traceability Gap",
            context: "Writing requirements for the 'Search' feature.",
            prompt: "How do you document the requirements?",
            choices: [
                { id: "bad", text: "User can search for products.", result: "Vague. Devs build a basic text match. Users fail." },
                { id: "good", text: "User needs to find specific SKUs to re-order quickly (Biz Goal: Retention).", result: "Impact. Devs build 'Recent Orders' search." }
            ],
            visualType: "chain_link"
        },
        // 5. PM
        "happy_path_doc": {
            role: "Product Manager",
            title: "The Happy Path",
            context: "You are writing the PRD for 'User Login'. The deadline is tight.",
            prompt: "Which requirement list do you send to the developers?",
            choices: [
                { id: "bad", text: "1. User enters email. 2. User enters password. 3. Success.", result: "Failure. 20% of users get stuck on errors." },
                { id: "good", text: "Define: Empty State, Loading State, Error State, Success State.", result: "Success. Zero rework." }
            ],
            visualType: "state_matrix"
        },
        // 6. DESIGNER
        "dribbble_effect": {
            role: "Designer",
            title: "The Dribbble Effect",
            context: "Designing the new 'Submit' button.",
            prompt: "Which style do you choose?",
            choices: [
                { id: "bad", text: "Light Grey text on White (Minimalist & Clean).", result: "Inaccessible. 20% of users usually cannot see it." },
                { id: "good", text: "High Contrast Blue (Accessible & Clear).", result: "Usable. Everyone can click." }
            ],
            visualType: "contrast_heatmap"
        },
        // 7. DEVELOPER
        "localhost_illusion": {
            role: "Developer",
            title: "The Localhost Illusion",
            context: "Testing the new animation. It looks buttery smooth on your M1 Max.",
            prompt: "Ready to merge?",
            choices: [
                { id: "bad", text: "Ship it! It works on my machine.", result: "Crash. Mobile users on 3G bounce instantly." },
                { id: "good", text: "Let me limit network to 3G and test again.", result: "Insight. You catch the lag and optimize." }
            ],
            visualType: "network_throttle"
        },
        // 8. QA
        "literal_pass": {
            role: "QA Engineer",
            title: "The Literal Pass",
            context: "Testing a ticket: 'Button should close modal'.",
            prompt: "The button touches the edge of the screen and is hard to click, but it works.",
            choices: [
                { id: "bad", text: "Mark as Passed. It meets requirements.", result: "Frustration. Users mis-click constantly." },
                { id: "good", text: "Fail it. 'Functional but unusable'.", result: "Quality. Design fixes the padding." }
            ],
            visualType: "bug_iceberg"
        },

        // Fallback
        "default": { role: "Unknown", title: "Wait...", context: "Scenario loading...", prompt: "...", choices: [], visualType: "none" }
    };

    const data = SCENARIOS[frictionId] || SCENARIOS["default"];

    const handleChoice = (id: string) => {
        if (id === "good") {
            setStep("visual");
        } else {
            alert(data.choices.find((c: any) => c.id === "bad").result);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-8 flex flex-col items-center justify-center">
            <button onClick={onBack} className="absolute top-8 left-8 text-gray-500 hover:text-white">← Select Role</button>

            <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl w-full"
            >
                {step === "intro" && (
                    <div className="space-y-8 text-center max-w-2xl mx-auto">
                        <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-500/20">
                            Assignment: {data.role}
                        </div>
                        <h1 className="text-5xl font-bold font-display">{data.title}</h1>

                        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl my-8 text-left space-y-6">
                            <div>
                                <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-2">Your Mission</h3>
                                <p className="text-xl text-white font-medium leading-relaxed">{data.mission || "Navigate the friction points effectively."}</p>
                            </div>
                            <div className="h-px bg-gray-800 w-full" />
                            <div>
                                <h3 className="text-xs text-red-400/70 uppercase tracking-widest mb-2">The Stakes</h3>
                                <p className="text-lg text-gray-400 leading-relaxed">{data.stakes || "Poor choices will negatively impact the project lifecycle."}</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setStep("scenario")}
                            className="px-10 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-white/10"
                        >
                            Start Simulation
                        </button>
                    </div>
                )}

                {step === "scenario" && (
                    <div className="space-y-8 text-center">
                        <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest">
                            {data.role} Simulation
                        </div>
                        <h1 className="text-4xl font-bold font-display">{data.title}</h1>
                        <p className="text-xl text-gray-400">{data.context}</p>

                        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl my-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                            <p className="text-2xl font-serif italic text-white leading-relaxed">"{data.prompt}"</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {data.choices.map((c: any) => (
                                <button
                                    key={c.id}
                                    onClick={() => handleChoice(c.id)}
                                    className="p-6 rounded-xl border border-white/10 hover:bg-blue-600/20 hover:border-blue-500 transition-all text-left group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
                                    <span className="block text-gray-500 text-xs font-mono mb-2 group-hover:text-blue-200">Say:</span>
                                    <span className="text-lg font-medium relative z-10">{c.text}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === "visual" && (
                    <div className="space-y-8 text-center">
                        <motion.h2
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="text-3xl font-bold"
                        >
                            Why that was the right choice
                        </motion.h2>

                        {/* 1. SALES ICEBERG */}
                        {data.visualType === "iceberg" && (
                            <div className="relative h-96 w-full bg-gradient-to-b from-sky-900/20 to-blue-900/40 rounded-3xl overflow-hidden border border-white/10 flex flex-col items-center justify-center p-8">
                                {/* Water Line */}
                                <div className="absolute top-[35%] left-0 right-0 h-0.5 bg-blue-400/30 z-10 flex items-center justify-end px-4">
                                    <span className="text-xs text-blue-300 font-mono tracking-widest bg-black/50 px-2 rounded">VISIBILITY LINE</span>
                                </div>

                                {/* The Tip (Revenue) */}
                                <motion.div
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="absolute top-[10%] z-20 flex flex-col items-center"
                                >
                                    <div className="bg-white text-blue-900 px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 text-center border-2 border-blue-500">
                                        <div className="text-xs text-blue-500 uppercase tracking-widest mb-1">Client Sees</div>
                                        <div className="text-lg">"Just a simple feature"</div>
                                        <div className="text-sm text-green-600 font-mono">+$50k Revenue</div>
                                    </div>
                                    <div className="w-0.5 h-16 bg-white/50 mt-1"></div>
                                </motion.div>

                                {/* The Mass (Hidden Costs) */}
                                <div className="absolute top-[35%] bottom-0 w-full flex flex-col items-center justify-start pt-12 space-y-2">
                                    <div className="text-xs text-blue-300/50 uppercase tracking-widest mb-4">The Reality (Tech Debt)</div>
                                    <div className="grid grid-cols-2 gap-3 w-3/4 max-w-md">
                                        {[
                                            { label: "Compliance Legal", cost: "$20k" },
                                            { label: "Legacy Code Refactor", cost: "$40k" },
                                            { label: "Server Scaling", cost: "$10k/mo" },
                                            { label: "QA Testing", cost: "2 Sprints" },
                                            { label: "User Training", cost: "$15k" },
                                            { label: "Maintenance", cost: "Forever" }
                                        ].map((item, i) => (
                                            <motion.div
                                                key={item.label}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.5 + (i * 0.1) }}
                                                className="bg-red-900/20 border border-red-500/30 p-3 rounded-lg flex justify-between items-center"
                                            >
                                                <span className="text-red-200 text-xs">{item.label}</span>
                                                <span className="text-red-400 font-mono text-xs">{item.cost}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <p className="absolute bottom-4 left-6 text-blue-400/60 font-mono text-[10px]">UX TOOL: SERVICE BLUEPRINTING</p>
                            </div>
                        )}

                        {/* 2. STATE MATRIX (PM) */}
                        {data.visualType === "state_matrix" && (
                            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                                    {["Idle", "Loading", "Success", "Error", "Empty"].map((s) => (
                                        <div key={s} className="space-y-2">
                                            <div className="aspect-[9/16] bg-gray-900 rounded border border-gray-700 relative overflow-hidden flex items-center justify-center">
                                                {s === "Loading" && <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>}
                                                {s === "Error" && <div className="text-red-500 text-xs text-center p-2">⚠️ Network Fail</div>}
                                                {s === "Empty" && <div className="text-gray-500 text-xs">No Data</div>}
                                                {s === "Success" && <div className="text-green-500 text-xs">✓ Done</div>}
                                                {s === "Idle" && <div className="w-12 h-2 bg-gray-800 rounded"></div>}
                                            </div>
                                            <div className="text-xs font-mono text-gray-400 capitalize">{s}</div>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-8 text-blue-200 font-mono text-sm">UX Tool: State Mapping</p>
                            </div>
                        )}

                        {/* 3. NETWORK THROTTLE (DEV) */}
                        {data.visualType === "network_throttle" && (
                            <div className="bg-black p-8 rounded-3xl border border-gray-800 flex flex-col items-center justify-center space-y-8">
                                <div className="flex gap-8">
                                    <div className="text-center space-y-2">
                                        <div className="text-xs text-gray-500">YOUR MAC (FIBER)</div>
                                        <div className="text-4xl font-bold text-green-500">0.2s</div>
                                    </div>
                                    <div className="w-px bg-gray-800 h-20"></div>
                                    <div className="text-center space-y-2">
                                        <div className="text-xs text-gray-500">REAL USER (3G)</div>
                                        <div className="text-4xl font-bold text-red-500 animate-pulse">4.8s</div>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-900 h-2 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: "100%" }}
                                        animate={{ width: "10%" }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="h-full bg-red-500"
                                    />
                                </div>
                                <p className="text-blue-200 font-mono text-sm">UX Tool: Performance Empathy</p>
                            </div>
                        )}

                        {/* GENERIC FALLBACK FOR OTHERS (FOR NOW) */}
                        {/* 0. LISTENING EQ (SALES PITCH) */}
                        {data.visualType === "listening_eq" && (
                            <div className="bg-black p-8 rounded-3xl border border-gray-800 flex flex-col items-center justify-center space-y-8">
                                <div className="space-y-6 w-full max-w-lg">
                                    {/* YOU */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs font-mono uppercase tracking-widest">
                                            <span className="text-gray-500">You Talking</span>
                                            <span className="text-red-500">90% Volume</span>
                                        </div>
                                        <div className="h-12 flex items-end gap-1 overflow-hidden">
                                            {Array.from({ length: 40 }).map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ height: "20%" }}
                                                    animate={{ height: ["20%", "100%", "50%", "90%"] }}
                                                    transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", delay: i * 0.02 }}
                                                    className="w-2 bg-red-500 rounded-t-sm opacity-80"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <div className="h-px bg-gray-800 w-full" />
                                    {/* CLIENT */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs font-mono uppercase tracking-widest">
                                            <span className="text-gray-500">Client Talking</span>
                                            <span className="text-gray-700">10% Volume</span>
                                        </div>
                                        <div className="h-12 flex items-end gap-1 overflow-hidden opacity-30">
                                            {Array.from({ length: 40 }).map((_, i) => (
                                                <div key={i} className="w-2 h-1 bg-green-500 rounded-t-sm" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center space-y-2">
                                    <h3 className="text-xl font-bold text-red-400">The "Feature Vomit" Ratio</h3>
                                    <p className="text-gray-400 text-sm max-w-md">
                                        When you pitch features immediately, you block the client from revealing their actual problem.
                                        <br /><br />
                                        <span className="text-blue-300 font-mono">{data.uxValue}</span>
                                    </p>
                                </div>
                            </div>
                        )}

                        {!["iceberg", "state_matrix", "network_throttle", "listening_eq"].includes(data.visualType) && (
                            <div className="bg-white/5 p-12 rounded-3xl border border-white/10 text-center">
                                <div className="text-6xl mb-6">✨</div>
                                <h3 className="text-xl font-bold mb-2">Simulation Complete</h3>
                                <p className="text-gray-400">By choosing correctly, you avoided the {data.role} Friction.</p>
                            </div>
                        )}

                        <div className="pt-8">
                            <button
                                onClick={onComplete}
                                className="px-8 py-3 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform"
                            >
                                Complete Training Scenario
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};
