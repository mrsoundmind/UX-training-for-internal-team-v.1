import { motion } from "framer-motion";
import { useState } from "react";

export type Designation =
    | "sales"
    | "crm"
    | "strategy"
    | "ba"
    | "pm"
    | "designer"
    | "developer"
    | "qa";

interface DesignationSelectProps {
    onSelect: (role: Designation) => void;
}

const ROLES: { id: Designation; title: string; icon: string; description: string }[] = [
    { id: "sales", title: "Sales", icon: "🤝", description: "The Promise Maker" },
    { id: "crm", title: "Client Partner", icon: "👔", description: "The Relationship Guardian" },
    { id: "strategy", title: "Strategy", icon: "🎯", description: "The Visionary" },
    { id: "ba", title: "Business Analyst", icon: "📋", description: "The Translator" },
    { id: "pm", title: "Product Manager", icon: "⚖️", description: "The Prioritizer" },
    { id: "designer", title: "Designer", icon: "🎨", description: "The Architect" },
    { id: "developer", title: "Developer", icon: "💻", description: "The Builder" },
    { id: "qa", title: "Quality Assurance", icon: "🛡️", description: "The Gatekeeper" },
];

export const DesignationSelect = ({ onSelect }: DesignationSelectProps) => {
    const [hoveredRole, setHoveredRole] = useState<Designation | null>(null);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-6 max-w-4xl mb-16"
            >
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold tracking-widest text-blue-400 font-mono">
                    INTERNAL TEAM TRAINING
                </div>
                <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight">
                    The Delivery Chain
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                    You've seen the cost of chaos. Now see the cause.
                    <br />
                    <span className="text-white font-medium">Select your role to understand your impact.</span>
                </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl">
                {ROLES.map((role, index) => (
                    <motion.button
                        key={role.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => onSelect(role.id)}
                        onMouseEnter={() => setHoveredRole(role.id)}
                        onMouseLeave={() => setHoveredRole(null)}
                        className="group relative h-48 bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-white/10 hover:border-blue-500/50 hover:scale-105 transition-all duration-300"
                    >
                        {/* Background Gradient on Hover */}
                        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${role.id === "sales" ? "from-yellow-500/10 to-orange-500/10" :
                                role.id === "crm" ? "from-purple-500/10 to-indigo-500/10" :
                                    role.id === "strategy" ? "from-blue-500/10 to-cyan-500/10" :
                                        role.id === "ba" ? "from-teal-500/10 to-green-500/10" :
                                            role.id === "pm" ? "from-pink-500/10 to-red-500/10" :
                                                role.id === "designer" ? "from-fuchsia-500/10 to-pink-500/10" :
                                                    role.id === "developer" ? "from-green-500/10 to-emerald-500/10" :
                                                        "from-red-500/10 to-rose-500/10"
                            }`} />

                        <div className="text-4xl filter grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">
                            {role.icon}
                        </div>

                        <div className="text-center relative z-10">
                            <div className="font-bold text-lg group-hover:text-white transition-colors">
                                {role.title}
                            </div>
                            <div className="text-xs text-gray-500 font-mono mt-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                {role.description}
                            </div>
                        </div>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};
