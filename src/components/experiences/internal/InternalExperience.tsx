import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DesignationSelect, Designation } from "./DesignationSelect";
import { InternalPipelineView } from "./InternalPipelineView";
import { FrictionSimulation } from "./FrictionSimulation";
import { InternalLandingView } from "./InternalLandingView";
import { RoleBriefingView } from "./RoleBriefingView";

type InternalStep = "landing" | "designation" | "briefing" | "pipeline" | "simulation";

interface InternalExperienceProps {
    onBack?: () => void;
}

// DEFAULT FRICTION MAP - Maps each role to their "Signature Scene"
const ROLE_TO_FRICTION: Record<Designation, string> = {
    sales: "yes_trap",
    crm: "doormat_dynamics",
    strategy: "vague_north",
    ba: "traceability_gap",
    pm: "happy_path_doc",
    designer: "dribbble_effect",
    developer: "localhost_illusion",
    qa: "literal_pass"
};

export const InternalExperience = ({ onBack }: InternalExperienceProps) => {
    const [step, setStep] = useState<InternalStep>("landing");
    const [role, setRole] = useState<Designation | null>(null);
    const [selectedFriction, setSelectedFriction] = useState<string | null>(null);

    const handleRoleSelect = (selected: Designation) => {
        setRole(selected);
        setStep("briefing");
    };

    const handleBriefingContinue = () => {
        if (!role) return;

        // DIRECT JUMP LOGIC:
        const defaultFriction = ROLE_TO_FRICTION[role];
        if (defaultFriction) {
            setSelectedFriction(defaultFriction);
            setStep("simulation");
        } else {
            // Fallback if mapping missing
            setStep("pipeline");
        }
    };

    const handleFrictionSelect = (frictionId: string) => {
        setSelectedFriction(frictionId);
        setStep("simulation");
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Back Button */}
            {onBack && step === "designation" && (
                <button
                    onClick={onBack}
                    className="fixed top-6 left-6 z-50 text-gray-500 hover:text-white transition-colors text-sm font-mono"
                >
                    ← Back
                </button>
            )}

            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full"
                >
                    {step === "landing" && (
                        <InternalLandingView onStart={() => setStep("designation")} />
                    )}

                    {step === "designation" && (
                        <DesignationSelect onSelect={handleRoleSelect} />
                    )}

                    {step === "briefing" && role && (
                        <RoleBriefingView
                            role={role}
                            onBack={() => setStep("designation")}
                            onContinue={handleBriefingContinue}
                        />
                    )}

                    {/* Pipeline View (Hidden for now unless fallback triggered) */}
                    {step === "pipeline" && role && (
                        <InternalPipelineView
                            role={role}
                            onBack={() => setStep("designation")}
                            onSelectFriction={handleFrictionSelect}
                        />
                    )}

                    {step === "simulation" && selectedFriction && (
                        <FrictionSimulation
                            frictionId={selectedFriction}
                            onBack={() => setStep("briefing")} // Back goes to Briefing
                            onComplete={() => setStep("briefing")} // Complete goes to Briefing (Mission Accomplished)
                        />
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};
