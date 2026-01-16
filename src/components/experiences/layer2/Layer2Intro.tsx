import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


interface Layer2IntroProps {
  onStart: () => void;
}

export const Layer2Intro = ({ onStart }: Layer2IntroProps) => {
  const [stage, setStage] = useState(0);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 pt-16">
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.div
            key="stage0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >


            <div className="text-center space-y-12 max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-6"
              >
                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground tracking-tight">
                  Apply what you understand
                </h1>
                <p className="text-xl md:text-2xl text-primary font-display">
                  See where UX friction originates
                </p>
              </motion.div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                onClick={() => setStage(1)}
                className="px-10 py-5 bg-secondary text-secondary-foreground font-display text-xl rounded-md hover:bg-secondary/80 transition-all duration-300"
              >
                Continue
              </motion.button>
            </div>
          </motion.div>
        )}

        {stage === 1 && (
          <motion.div
            key="stage1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >


            <div className="text-center space-y-12 max-w-3xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-8 md:p-10 text-left space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                  This journey starts as a shared delivery experience.
                </h2>

                <p className="text-muted-foreground leading-relaxed">
                  Everyone goes through the same system first.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Later, you'll notice how different roles feel the consequences differently—not because of responsibility, but because of <span className="text-foreground">visibility</span>.
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="text-foreground/70 text-sm">
                    A developer sees complexity. A tester sees edge cases. A PM sees delays. A client sees gaps.
                    <br />
                    <span className="text-foreground">Same decisions. Different pain.</span>
                  </p>
                </div>
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                onClick={() => setStage(2)}
                className="px-8 py-4 bg-secondary text-secondary-foreground font-display text-lg rounded-md hover:bg-secondary/80 transition-colors"
              >
                Continue
              </motion.button>
            </div>
          </motion.div>
        )}

        {stage === 2 && (
          <motion.div
            key="stage2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >


            <div className="text-center space-y-12 max-w-3xl mx-auto">
              <div className="bg-friction/5 border border-friction/20 rounded-lg p-8 md:p-10 text-left space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                  Nothing here is judged.
                </h2>

                <div className="space-y-4 text-muted-foreground">
                  <p>Every choice moves the system in a direction.</p>
                  <p>Some directions feel faster.</p>
                  <p>Some feel clearer.</p>
                </div>

                <p className="text-foreground pt-4 border-t border-border/50">
                  What matters is <span className="text-primary">when the cost shows up</span>—not whether the choice was "correct."
                </p>
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                onClick={() => setStage(3)}
                className="px-8 py-4 bg-secondary text-secondary-foreground font-display text-lg rounded-md hover:bg-secondary/80 transition-colors"
              >
                Continue
              </motion.button>
            </div>
          </motion.div>
        )}

        {stage === 3 && (
          <motion.div
            key="stage3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >


            <div className="text-center space-y-12 max-w-3xl mx-auto">
              <div className="text-left bg-card border border-border rounded-lg p-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">Project</p>
                  <p className="text-xl font-display text-foreground">Client Portal Redesign</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Timeline</p>
                    <p className="text-lg font-mono text-foreground">90 days</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Budget</p>
                    <p className="text-lg font-mono text-foreground">Fixed</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Stakeholders</p>
                    <p className="text-lg font-mono text-foreground">Watching</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground">
                    You'll move through each phase of delivery. Your decisions will shape what happens next.
                  </p>
                </div>
              </div>

              <button
                onClick={onStart}
                className="px-10 py-5 bg-primary text-primary-foreground font-display text-xl rounded-md hover:bg-primary/90 transition-colors"
              >
                Begin Discovery
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
