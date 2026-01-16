import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useSDLC } from "../SDLCContext";
import { Layer2Wrapper, PhaseContextCard, InteractionArea, PhaseReflection } from "../Layer2Wrapper";

interface LaunchPhaseProps {
  onComplete: () => void;
}

type Stage = "context" | "interaction" | "reflection";

export const LaunchPhase = ({ onComplete }: LaunchPhaseProps) => {
  const [stage, setStage] = useState<Stage>("context");
  const [launchStep, setLaunchStep] = useState(0);
  const [showClientFeedback, setShowClientFeedback] = useState(false);
  const [clientReaction, setClientReaction] = useState<string[]>([]);
  
  const { project, addDecision } = useSDLC();

  const proceedLaunch = useCallback(() => {
    if (launchStep < 3) {
      setLaunchStep(prev => prev + 1);
      
      // Show client feedback after deployment
      if (launchStep === 2) {
        setShowClientFeedback(true);
        
        // Generate client reactions based on debt
        const reactions: string[] = [];
        
        const deferredBugs = project.uxDebt.filter(d => 
          d.source === "Testing" && d.type === "skip"
        );
        
        const assumptionDebt = project.uxDebt.filter(d => d.type === "assumption");
        const designDebt = project.uxDebt.filter(d => d.source === "Design");
        
        if (deferredBugs.length > 0) {
          reactions.push("Some users are reporting issues with search functionality.");
        }
        
        if (assumptionDebt.length > 0) {
          reactions.push("The dashboard doesn't show what I expected. We discussed different metrics.");
        }
        
        if (designDebt.length > 0) {
          reactions.push("The error messages aren't helpful. Users are calling support.");
        }
        
        if (project.escalationTriggered) {
          reactions.push("We noticed the delays. What happened during development?");
        }
        
        if (reactions.length === 0) {
          reactions.push("Launch looks smooth. Users are onboarding successfully.");
          reactions.push("The portal is much better than the old system. Good work.");
        }
        
        setClientReaction(reactions);
      }
    } else {
      addDecision(
        "Launch",
        `Launched with ${project.uxDebt.filter(d => d.visibility === "visible").length} known issues`,
        project.escalationTriggered ? "Stakeholders aware of delays" : undefined
      );
      setStage("reflection");
    }
  }, [launchStep, project, addDecision]);

  const startInteraction = () => setStage("interaction");

  const launchSteps = [
    { title: "Pre-launch checklist", description: "Final verification before go-live" },
    { title: "Deployment", description: "System goes live" },
    { title: "Monitoring", description: "Watching for immediate issues" },
    { title: "Handoff", description: "Client takes ownership" },
  ];

  // Calculate severity of launch
  const visibleDebt = project.uxDebt.filter(d => d.visibility !== "hidden");
  const criticalDebt = project.uxDebt.filter(d => 
    d.description.toLowerCase().includes("critical") || 
    d.description.toLowerCase().includes("keyboard") ||
    d.description.toLowerCase().includes("accessibility")
  );

  if (stage === "context") {
    return (
      <Layer2Wrapper stage="context" phase="Launch">
        <PhaseContextCard>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground text-lg uppercase tracking-wide"
          >
            Phase 6 of 7
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight"
          >
            Launch & Adoption
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <p className="text-xl text-foreground/80">
              Testing is complete. The system is ready for real users.
            </p>
            
            <div className="text-left bg-card/50 border border-border rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Timeline remaining:</span>
                  <span className={`ml-2 font-mono ${
                    project.timeline < 20 ? "text-friction" : "text-foreground"
                  }`}>
                    {project.timeline} days
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Known issues:</span>
                  <span className="ml-2 font-mono text-foreground">{visibleDebt.length}</span>
                </div>
              </div>
              
              {project.escalationTriggered && (
                <p className="text-friction text-sm pt-2 border-t border-border">
                  Note: Project was escalated during development. Stakeholders are watching closely.
                </p>
              )}
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            onClick={startInteraction}
            className="mt-8 px-8 py-4 bg-secondary text-secondary-foreground font-display text-lg rounded-md hover:bg-secondary/80 transition-colors"
          >
            Begin launch
          </motion.button>
        </PhaseContextCard>
      </Layer2Wrapper>
    );
  }

  if (stage === "interaction") {
    return (
      <Layer2Wrapper stage="interaction" phase="Launch">
        <InteractionArea>
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-display font-semibold text-foreground">
                Launch Sequence
              </h2>
              <p className="text-muted-foreground">
                Final steps before real users arrive
              </p>
            </div>
            
            {/* Launch steps */}
            <div className="space-y-4">
              {launchSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-5 rounded-lg border transition-all ${
                    index < launchStep
                      ? "bg-relief/5 border-relief/30"
                      : index === launchStep
                        ? "bg-primary/5 border-primary/50"
                        : "bg-card border-border opacity-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono ${
                      index < launchStep
                        ? "bg-relief text-primary-foreground"
                        : index === launchStep
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}>
                      {index < launchStep ? "✓" : index + 1}
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-foreground">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Client feedback after deployment */}
            {showClientFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border rounded-lg p-6 space-y-4"
              >
                <h3 className="font-display font-medium text-foreground">First 24 Hours — Client Feedback</h3>
                
                <div className="space-y-3">
                  {clientReaction.map((reaction, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.5 }}
                      className="flex gap-3 text-sm"
                    >
                      <span className="text-muted-foreground">📧</span>
                      <p className={`${
                        reaction.includes("reporting") || reaction.includes("doesn't show") || reaction.includes("aren't helpful") || reaction.includes("delays")
                          ? "text-friction"
                          : "text-relief"
                      }`}>
                        "{reaction}"
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
            
            {/* Proceed button */}
            <div className="flex justify-center">
              <button
                onClick={proceedLaunch}
                className="px-8 py-4 bg-primary text-primary-foreground font-display text-lg rounded-md hover:bg-primary/90 transition-colors"
              >
                {launchStep < 3 ? launchSteps[launchStep].title : "Complete Launch"}
              </button>
            </div>
          </div>
        </InteractionArea>
      </Layer2Wrapper>
    );
  }

  // Reflection
  const hasNegativeFeedback = clientReaction.some(r => 
    r.includes("reporting") || r.includes("doesn't show") || r.includes("aren't helpful") || r.includes("delays")
  );
  
  return (
    <Layer2Wrapper stage="reflection" phase="Launch">
      <PhaseReflection>
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground">
              What happened
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The portal launched. Real users arrived. 
              {hasNegativeFeedback 
                ? " Some immediate feedback surfaced issues that trace back to earlier phases."
                : " Early feedback is positive."
              }
            </p>
          </motion.div>
          
          {hasNegativeFeedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-friction/5 border border-friction/20 rounded-lg p-6 space-y-4"
            >
              <h3 className="text-lg font-display font-medium text-friction">
                Tracing issues to their source
              </h3>
              
              <div className="space-y-3 text-sm">
                {clientReaction.filter(r => r.includes("reporting")).length > 0 && (
                  <p className="text-muted-foreground">
                    <span className="text-friction">Search issues:</span> Deferred from Testing. 
                    Edge case not caught due to rushed QA timeline.
                  </p>
                )}
                
                {clientReaction.filter(r => r.includes("doesn't show")).length > 0 && (
                  <p className="text-muted-foreground">
                    <span className="text-friction">Wrong dashboard data:</span> Developer assumption during blocked ticket. 
                    Unclear requirement from earlier phase.
                  </p>
                )}
                
                {clientReaction.filter(r => r.includes("aren't helpful")).length > 0 && (
                  <p className="text-muted-foreground">
                    <span className="text-friction">Unhelpful errors:</span> Design shortcut. 
                    "Generic error page" pattern doesn't help users recover.
                  </p>
                )}
              </div>
            </motion.div>
          )}
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-display font-medium text-foreground">
              What this reveals
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Launch is where everything becomes real. Every skip, every assumption, every quick decision 
              either pays off or costs you. The issues clients see today were created weeks or months ago, 
              in phases that felt far from "user experience."
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="pt-6 border-t border-border"
          >
            <p className="text-foreground/60 text-sm mb-6">
              Users experience your process. They just don't know it.
            </p>
            <button
              onClick={onComplete}
              className="px-6 py-3 bg-primary text-primary-foreground font-display rounded-md hover:bg-primary/90 transition-colors"
            >
              Continue to Maintenance
            </button>
          </motion.div>
        </div>
      </PhaseReflection>
    </Layer2Wrapper>
  );
};
