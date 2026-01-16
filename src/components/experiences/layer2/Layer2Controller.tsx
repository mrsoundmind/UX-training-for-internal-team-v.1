import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SDLCProvider, useSDLC } from "./SDLCContext";
import { Layer2Intro } from "./Layer2Intro";
import { DiscoveryPhase } from "./phases/DiscoveryPhase";
import { RequirementsPhase } from "./phases/RequirementsPhase";
import { DesignPhase } from "./phases/DesignPhase";
import { DevelopmentPhase } from "./phases/DevelopmentPhase";
import { TestingPhase } from "./phases/TestingPhase";
import { LaunchPhase } from "./phases/LaunchPhase";
import { MaintenancePhase } from "./phases/MaintenancePhase";
import { Layer2Complete } from "./Layer2Complete";

type Layer2Step = 
  | "intro"
  | "discovery"
  | "requirements"
  | "design"
  | "development"
  | "testing"
  | "launch"
  | "maintenance"
  | "complete";

const LAYER2_ORDER: Layer2Step[] = [
  "intro",
  "discovery",
  "requirements",
  "design",
  "development",
  "testing",
  "launch",
  "maintenance",
  "complete"
];

interface Layer2ControllerInnerProps {
  onComplete: () => void;
  onRestart: () => void;
}

const Layer2ControllerInner = ({ onComplete, onRestart }: Layer2ControllerInnerProps) => {
  const [currentStep, setCurrentStep] = useState<Layer2Step>("intro");
  const { reset } = useSDLC();
  
  const goToNext = useCallback(() => {
    const currentIndex = LAYER2_ORDER.indexOf(currentStep);
    if (currentIndex < LAYER2_ORDER.length - 1) {
      setCurrentStep(LAYER2_ORDER[currentIndex + 1]);
    }
  }, [currentStep]);
  
  const restart = useCallback(() => {
    reset();
    setCurrentStep("intro");
    onRestart();
  }, [reset, onRestart]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentStep}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {currentStep === "intro" && (
          <Layer2Intro onStart={goToNext} />
        )}
        
        {currentStep === "discovery" && (
          <DiscoveryPhase onComplete={goToNext} />
        )}
        
        {currentStep === "requirements" && (
          <RequirementsPhase onComplete={goToNext} />
        )}
        
        {currentStep === "design" && (
          <DesignPhase onComplete={goToNext} />
        )}
        
        {currentStep === "development" && (
          <DevelopmentPhase onComplete={goToNext} />
        )}
        
        {currentStep === "testing" && (
          <TestingPhase onComplete={goToNext} />
        )}
        
        {currentStep === "launch" && (
          <LaunchPhase onComplete={goToNext} />
        )}
        
        {currentStep === "maintenance" && (
          <MaintenancePhase onComplete={goToNext} />
        )}
        
        {currentStep === "complete" && (
          <Layer2Complete onRestart={restart} />
        )}
      </motion.div>
    </AnimatePresence>
  );
};

interface Layer2ControllerProps {
  onComplete: () => void;
  onRestart: () => void;
}

export const Layer2Controller = ({ onComplete, onRestart }: Layer2ControllerProps) => {
  return (
    <SDLCProvider>
      <Layer2ControllerInner onComplete={onComplete} onRestart={onRestart} />
    </SDLCProvider>
  );
};
