import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GlobalExperienceProvider, useGlobalExperience } from "./GlobalExperienceContext";
import { LayerSwitcher } from "./LayerSwitcher";
import { IntroScreen } from "./IntroScreen";
import { DoorExperience } from "./DoorExperience";
import { SilentButtonExperience } from "./SilentButtonExperience";
import { ConfusingFormExperience } from "./ConfusingFormExperience";
import { DelayedResponseExperience } from "./DelayedResponseExperience";
import { PatternPause } from "./PatternPause";
import { BridgeToWork } from "./BridgeToWork";
import { Layer15Controller } from "./layer15/Layer15Controller";
import { Layer2Controller } from "./layer2/Layer2Controller";

type ExperienceStep =
  | "intro"
  | "door"
  | "silent-button"
  | "confusing-form"
  | "delayed-response"
  | "pattern-pause"
  | "bridge"
  | "layer15"
  | "layer2";

const EXPERIENCE_ORDER: ExperienceStep[] = [
  "intro",
  "door",
  "silent-button",
  "confusing-form",
  "delayed-response",
  "pattern-pause",
  "bridge",
  "layer15",
  "layer2"
];

const ExperienceControllerInner = () => {
  const [currentStep, setCurrentStep] = useState<ExperienceStep>("intro");
  const { state, completeLayer1Experience, setPatternPauseSeen, setBridgeSeen, setCurrentLayer } = useGlobalExperience();

  const goToNext = useCallback(() => {
    const currentIndex = EXPERIENCE_ORDER.indexOf(currentStep);
    if (currentIndex < EXPERIENCE_ORDER.length - 1) {
      const nextStep = EXPERIENCE_ORDER[currentIndex + 1];
      setCurrentStep(nextStep);

      // Track completions
      if (["door", "silent-button", "confusing-form", "delayed-response"].includes(currentStep)) {
        completeLayer1Experience(currentStep);
      }
      if (currentStep === "pattern-pause") {
        setPatternPauseSeen();
      }
      if (currentStep === "bridge") {
        setBridgeSeen();
      }
      if (nextStep === "layer15") {
        setCurrentLayer("layer1.5");
      }
      if (nextStep === "layer2") {
        setCurrentLayer("layer2");
      }
    }
  }, [currentStep, completeLayer1Experience, setPatternPauseSeen, setBridgeSeen, setCurrentLayer]);

  const restart = useCallback(() => {
    setCurrentStep("intro");
    setCurrentLayer("layer1");
  }, [setCurrentLayer]);

  const goBackToLayer1 = useCallback(() => {
    setCurrentStep("bridge");
    setCurrentLayer("layer1");
  }, [setCurrentLayer]);

  // Show layer switcher always
  const showLayerSwitcher = true;

  // Determine if we need to show a placeholder for the current layer
  // Steps that are primarily Layer 1 experiences don't have native Layer 1.5/2 content yet
  const LAYER1_CENTRIC_STEPS: ExperienceStep[] = [
    "intro",
    "door",
    "silent-button",
    "confusing-form",
    "delayed-response",
    "pattern-pause",
    "bridge"
  ];

  const needsPlaceholder = LAYER1_CENTRIC_STEPS.includes(currentStep) && state.currentLayer !== "layer1";

  return (
    <>
      {showLayerSwitcher && <LayerSwitcher />}

      {needsPlaceholder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full text-center space-y-6">
            <h2 className="text-3xl font-display font-semibold text-foreground">
              {state.currentLayer === "layer1.5" ? "Understand" : "Apply"} Perspective
            </h2>
            <p className="text-muted-foreground text-lg">
              Viewing the <span className="font-medium text-foreground">{currentStep.replace("-", " ")}</span> experience through the lens of {state.currentLayer === "layer1.5" ? "Patterns" : "Delivery"}.
            </p>
            <div className="p-4 bg-secondary/30 rounded-lg border border-border/50">
              <p className="text-sm text-muted-foreground">
                Phase remains active. Switch back to "Feel" to resume interaction.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {currentStep === "intro" && (
            <IntroScreen onStart={goToNext} />
          )}

          {currentStep === "door" && (
            <DoorExperience onComplete={goToNext} />
          )}

          {currentStep === "silent-button" && (
            <SilentButtonExperience onComplete={goToNext} />
          )}

          {currentStep === "confusing-form" && (
            <ConfusingFormExperience onComplete={goToNext} />
          )}

          {currentStep === "delayed-response" && (
            <DelayedResponseExperience onComplete={goToNext} />
          )}

          {currentStep === "pattern-pause" && (
            <PatternPause onComplete={goToNext} />
          )}

          {currentStep === "bridge" && (
            <BridgeToWork onComplete={goToNext} />
          )}

          {currentStep === "layer15" && (
            <Layer15Controller onComplete={goToNext} onBack={goBackToLayer1} />
          )}

          {currentStep === "layer2" && (
            <Layer2Controller onComplete={() => { }} onRestart={restart} />
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export const ExperienceController = () => {
  return (
    <GlobalExperienceProvider>
      <ExperienceControllerInner />
    </GlobalExperienceProvider>
  );
};
