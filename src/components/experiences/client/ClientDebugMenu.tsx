import { useState } from "react";
import { Menu, X } from "lucide-react";

interface ClientDebugMenuProps {
    currentStep: string;
    onJump: (step: any) => void;
}

export const ClientDebugMenu = ({ currentStep, onJump }: ClientDebugMenuProps) => {
    const [isOpen, setIsOpen] = useState(false);

    // Group steps for clearer navigation
    const steps = [
        { id: "intro", label: "Intro" },
        { id: "primer_door", label: "1. Primer: Door" },
        { id: "lesson_door", label: "1b. Lesson: Door" },
        { id: "primer_stove", label: "2. Primer: Stove" },
        { id: "primer_ketchup", label: "3. Primer: Ketchup" },

        { id: "primer_recap", label: ">>> Recap: Empathy" },
        { id: "business_intro", label: ">>> Intro: Business" },

        { id: "funnel_bait", label: "4. Funnel: Bait (Ad)" },
        { id: "lesson_bait", label: "4b. Lesson: Ad Waste" },
        { id: "funnel_chaos", label: "5. Funnel: Chaos (Home)" },
        { id: "lesson_chaos", label: "5b. Lesson: Vanity Risk" },
        { id: "funnel_wall", label: "6. Funnel: Wall (Popup)" },
        { id: "lesson_wall", label: "6b. Lesson: Brand" },
        { id: "funnel_maze", label: "7. Funnel: Maze (Nav)" },
        { id: "lesson_maze", label: "7b. Lesson: Sales" },
        { id: "funnel_trap", label: "8. Funnel: Trap (Reg)" },
        { id: "lesson_trap", label: "8b. Lesson: Abandon" },

        { id: "revenue_loss", label: ">>> 9. THE COST (Calc)" },

        { id: "fix_intro", label: "10. The Turnaround" },
        { id: "good_bait", label: "11. Fix: Relevance" },
        { id: "good_chaos", label: "12. Fix: Clarity" },
        { id: "good_wall", label: "13. Fix: Respect" },
        { id: "good_maze", label: "14. Fix: Findability" },
        { id: "good_trap", label: "15. Fix: Freedom" },

        { id: "revenue_gain", label: ">>> 16. THE GAIN (Calc)" },
    ];

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed top-4 right-4 z-[60] p-2 bg-black/50 backdrop-blur-md rounded-full text-white/50 hover:text-white border border-white/10 transition-colors"
                aria-label="Open Menu"
            >
                <Menu size={20} />
            </button>

            {/* Overlay & Menu */}
            {isOpen && (
                <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex justify-end">
                    {/* Close Area */}
                    <div className="flex-1" onClick={() => setIsOpen(false)} />

                    {/* Menu Panel */}
                    <div className="w-80 h-full bg-void border-l border-white/10 flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right duration-300">
                        <div className="p-4 border-b border-white/5 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Navigation</h3>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-1">
                            {steps.map((step) => (
                                <button
                                    key={step.id}
                                    onClick={() => {
                                        onJump(step.id);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors border ${currentStep === step.id
                                            ? "bg-primary/20 text-primary border-primary/30 font-medium"
                                            : "border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    {step.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
