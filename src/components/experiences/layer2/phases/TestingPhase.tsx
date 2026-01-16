import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useSDLC } from "../SDLCContext";
import { Layer2Wrapper, PhaseContextCard, InteractionArea, PhaseReflection, ConsequenceSurface } from "../Layer2Wrapper";

interface TestingPhaseProps {
  onComplete: () => void;
}

type Stage = "context" | "interaction" | "reflection";

interface Bug {
  id: string;
  title: string;
  severity: "critical" | "major" | "minor";
  source: string;
  description: string;
  action: "fix" | "defer" | "wontfix" | null;
  fixTime: number;
}

export const TestingPhase = ({ onComplete }: TestingPhaseProps) => {
  const [stage, setStage] = useState<Stage>("context");
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [currentBug, setCurrentBug] = useState<Bug | null>(null);
  const [showNoGoodOption, setShowNoGoodOption] = useState(false);
  
  const { project, addDecision, addUXDebt, addRoleImpact, consumeTimeline, triggerNoGoodOption } = useSDLC();

  // Generate bugs based on accumulated debt
  useEffect(() => {
    const generatedBugs: Bug[] = [];
    
    // Core bugs that always exist
    generatedBugs.push({
      id: "edge-case-1",
      title: "Search returns no results for special characters",
      severity: "major",
      source: "Edge case",
      description: "Users searching with quotes or ampersands get empty results",
      action: null,
      fixTime: 2
    });
    
    // Bugs from discovery debt
    const discoveryDebt = project.uxDebt.filter(d => d.source === "Discovery");
    if (discoveryDebt.length > 0) {
      generatedBugs.push({
        id: "discovery-1",
        title: "Keyboard navigation doesn't work in main menu",
        severity: "critical",
        source: "Discovery gap",
        description: "Accessibility user's needs were not captured in discovery",
        action: null,
        fixTime: 4
      });
    }
    
    // Bugs from requirements debt
    const reqDebt = project.uxDebt.filter(d => d.source === "Requirements");
    if (reqDebt.length >= 2) {
      generatedBugs.push({
        id: "req-1",
        title: "Export generates wrong date format",
        severity: "major",
        source: "Vague requirement",
        description: "Requirement said 'export dates' but didn't specify format",
        action: null,
        fixTime: 3
      });
    }
    
    // Bugs from design debt
    const designDebt = project.uxDebt.filter(d => d.source === "Design");
    if (designDebt.length > 0) {
      generatedBugs.push({
        id: "design-1",
        title: "Error page shows generic message, no recovery path",
        severity: "major",
        source: "Design shortcut",
        description: "Quick design pattern doesn't help users understand or recover",
        action: null,
        fixTime: 3
      });
    }
    
    // Bugs from development assumptions
    const devDebt = project.uxDebt.filter(d => d.source === "Development");
    if (devDebt.length > 0) {
      generatedBugs.push({
        id: "dev-1",
        title: "Dashboard shows data developer assumed was needed",
        severity: "major",
        source: "Developer assumption",
        description: "Stakeholder expected different metrics than what's displayed",
        action: null,
        fixTime: 5
      });
    }
    
    // Always add a minor bug
    generatedBugs.push({
      id: "minor-1",
      title: "Loading spinner appears slightly off-center",
      severity: "minor",
      source: "Implementation",
      description: "Visual polish issue",
      action: null,
      fixTime: 0.5
    });
    
    setBugs(generatedBugs);
  }, [project.uxDebt]);

  const handleBug = useCallback((bug: Bug) => {
    setCurrentBug(bug);
    
    // Trigger no-good-option for critical bugs when timeline is low
    if (bug.severity === "critical" && project.timeline < 30) {
      setShowNoGoodOption(true);
      triggerNoGoodOption();
    }
  }, [project.timeline, triggerNoGoodOption]);

  const resolveBug = useCallback((action: "fix" | "defer" | "wontfix") => {
    if (!currentBug) return;
    
    setBugs(prev => prev.map(b => 
      b.id === currentBug.id ? { ...b, action } : b
    ));
    
    if (action === "fix") {
      consumeTimeline(currentBug.fixTime);
    } else if (action === "defer") {
      addUXDebt({
        source: "Testing",
        type: "skip",
        description: `Bug deferred: ${currentBug.title}`,
        visibility: "surfacing"
      });
      
      addRoleImpact({
        role: "client",
        pain: `Users will encounter: ${currentBug.title}`,
        intensity: currentBug.severity === "critical" ? 5 : currentBug.severity === "major" ? 4 : 2
      });
    } else if (action === "wontfix") {
      addUXDebt({
        source: "Testing",
        type: "skip",
        description: `Bug accepted: ${currentBug.title}`,
        visibility: "visible"
      });
    }
    
    setCurrentBug(null);
    setShowNoGoodOption(false);
  }, [currentBug, addUXDebt, addRoleImpact, consumeTimeline]);

  const completeTesting = useCallback(() => {
    const fixed = bugs.filter(b => b.action === "fix").length;
    const deferred = bugs.filter(b => b.action === "defer").length;
    const wontfix = bugs.filter(b => b.action === "wontfix").length;
    const unresolved = bugs.filter(b => b.action === null).length;
    
    // Unresolved bugs carry forward
    bugs.filter(b => b.action === null).forEach(b => {
      addUXDebt({
        source: "Testing",
        type: "skip",
        description: `Untriaged bug: ${b.title}`,
        visibility: "hidden"
      });
    });
    
    addDecision(
      "Testing",
      `${fixed} fixed, ${deferred} deferred to post-launch, ${wontfix} won't fix, ${unresolved} unresolved`,
      deferred + wontfix > fixed ? "Quality traded for timeline" : undefined
    );
    
    setStage("reflection");
  }, [bugs, addDecision, addUXDebt]);

  const startInteraction = () => setStage("interaction");
  
  const fixedCount = bugs.filter(b => b.action === "fix").length;
  const deferredCount = bugs.filter(b => b.action === "defer").length;
  const wontfixCount = bugs.filter(b => b.action === "wontfix").length;
  const criticalBugs = bugs.filter(b => b.severity === "critical");

  if (stage === "context") {
    return (
      <Layer2Wrapper stage="context" phase="Testing">
        <PhaseContextCard>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground text-lg uppercase tracking-wide"
          >
            Phase 5 of 7
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight"
          >
            Testing & QA
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <p className="text-xl text-foreground/80">
              Development is complete. QA runs their test cycles. Bugs surface.
            </p>
            
            <div className="text-left bg-card/50 border border-border rounded-lg p-6 space-y-4">
              <p className="text-muted-foreground">
                <span className="text-foreground font-medium">The situation:</span> QA found {bugs.length} issues. 
                Some are edge cases. Some trace back to earlier phases. 
                Not all can be fixed before launch.
              </p>
              
              {project.timeline < 40 && (
                <p className="text-friction text-sm">
                  Timeline is tight. Every fix day is a launch delay.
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
            Review bug report
          </motion.button>
        </PhaseContextCard>
      </Layer2Wrapper>
    );
  }

  if (stage === "interaction") {
    return (
      <Layer2Wrapper stage="interaction" phase="Testing">
        <InteractionArea>
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-display font-semibold text-foreground">
                QA Bug Report
              </h2>
              <p className="text-muted-foreground">
                Triage each issue. Fix, defer, or accept.
              </p>
            </div>
            
            {/* Bug resolution modal */}
            {currentBug && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-void/80 flex items-center justify-center z-50 p-4"
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="bg-card border border-border rounded-lg p-8 max-w-lg w-full space-y-6"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded uppercase ${
                        currentBug.severity === "critical" 
                          ? "bg-friction/20 text-friction"
                          : currentBug.severity === "major"
                            ? "bg-clarity/20 text-clarity"
                            : "bg-muted text-muted-foreground"
                      }`}>
                        {currentBug.severity}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Source: {currentBug.source}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {currentBug.title}
                    </h3>
                    <p className="text-muted-foreground mt-2">{currentBug.description}</p>
                  </div>
                  
                  {showNoGoodOption && (
                    <div className="bg-friction/10 border border-friction/30 rounded-lg p-4">
                      <p className="text-friction font-medium mb-2">⚠ No good option</p>
                      <p className="text-sm text-muted-foreground">
                        This is a critical bug but fixing it will delay launch. 
                        Launching with it risks user impact. You must choose which damage to accept.
                      </p>
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <p className="text-sm text-foreground font-medium">What do you do?</p>
                    
                    <button
                      onClick={() => resolveBug("fix")}
                      className="w-full p-4 text-left rounded-lg border border-relief/30 bg-relief/5 hover:bg-relief/10 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-relief">Fix it</span>
                        <span className="text-xs text-muted-foreground">+{currentBug.fixTime}d</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Resolve properly. Timeline extends.</p>
                    </button>
                    
                    <button
                      onClick={() => resolveBug("defer")}
                      className="w-full p-4 text-left rounded-lg border border-clarity/30 bg-clarity/5 hover:bg-clarity/10 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-clarity">Defer to post-launch</span>
                        <span className="text-xs text-muted-foreground">+0d</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Launch with issue. Fix in next release. Users may encounter it.</p>
                    </button>
                    
                    <button
                      onClick={() => resolveBug("wontfix")}
                      className="w-full p-4 text-left rounded-lg border border-friction/30 bg-friction/5 hover:bg-friction/10 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-friction">Won't fix</span>
                        <span className="text-xs text-muted-foreground">+0d</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Accept as permanent limitation. Document and move on.</p>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
            
            {/* Bug list */}
            <div className="space-y-3">
              {bugs.map((bug, index) => (
                <motion.div
                  key={bug.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => !bug.action && handleBug(bug)}
                  className={`p-4 rounded-lg border transition-all ${
                    bug.action 
                      ? bug.action === "fix"
                        ? "bg-relief/5 border-relief/30"
                        : bug.action === "defer"
                          ? "bg-clarity/5 border-clarity/30"
                          : "bg-friction/5 border-friction/30"
                      : "bg-card border-border cursor-pointer hover:border-muted-foreground"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded uppercase ${
                          bug.severity === "critical" 
                            ? "bg-friction/20 text-friction"
                            : bug.severity === "major"
                              ? "bg-clarity/20 text-clarity"
                              : "bg-muted text-muted-foreground"
                        }`}>
                          {bug.severity}
                        </span>
                        <span className="text-xs text-muted-foreground">{bug.source}</span>
                      </div>
                      <h3 className="font-display font-medium text-foreground">{bug.title}</h3>
                    </div>
                    
                    {bug.action && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        bug.action === "fix" 
                          ? "bg-relief/20 text-relief"
                          : bug.action === "defer"
                            ? "bg-clarity/20 text-clarity"
                            : "bg-friction/20 text-friction"
                      }`}>
                        {bug.action === "fix" ? "Fixed" : bug.action === "defer" ? "Deferred" : "Won't Fix"}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Status and actions */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                <span className="text-relief font-mono">{fixedCount}</span> fixed · 
                <span className="text-clarity font-mono"> {deferredCount}</span> deferred · 
                <span className="text-friction font-mono"> {wontfixCount}</span> won't fix
              </div>
              
              <button
                onClick={completeTesting}
                className="px-6 py-3 bg-primary text-primary-foreground font-display rounded-md hover:bg-primary/90 transition-colors"
              >
                Complete Testing
              </button>
            </div>
          </div>
        </InteractionArea>
      </Layer2Wrapper>
    );
  }

  // Reflection
  return (
    <Layer2Wrapper stage="reflection" phase="Testing">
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
              QA found {bugs.length} issues. {fixedCount} were fixed. 
              {deferredCount > 0 && ` ${deferredCount} will launch with the product.`}
              {wontfixCount > 0 && ` ${wontfixCount} are accepted limitations.`}
            </p>
          </motion.div>
          
          {deferredCount > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <ConsequenceSurface
                title="Deferred bugs become user experiences"
                description="Every deferred issue is a friction point real users will encounter. Support will field tickets. Reviews may mention it."
                roleImpacts={[
                  { role: "Client", pain: "Users encounter known issues" },
                  { role: "PM", pain: "Must communicate known limitations" },
                  { role: "Dev", pain: "Post-launch fixes compete with new features" }
                ]}
              />
            </motion.div>
          )}
          
          {criticalBugs.some(b => b.action !== "fix") && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="bg-friction/5 border border-friction/20 rounded-lg p-4"
            >
              <p className="text-friction font-medium mb-2">Critical issue launching with product</p>
              <p className="text-sm text-muted-foreground">
                A critical bug was not fixed before launch. This is now a known risk in production.
              </p>
            </motion.div>
          )}
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-display font-medium text-foreground">
              Why bugs trace to earlier phases
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Notice how many bugs came from "Discovery gap", "Vague requirement", or "Design shortcut"? 
              Testing doesn't create issues—it reveals them. Every upstream decision either 
              prevents or manufactures the bugs QA finds.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="pt-6 border-t border-border"
          >
            <p className="text-foreground/60 text-sm mb-6">
              Testing is the mirror. It shows what you built, not what you intended.
            </p>
            <button
              onClick={onComplete}
              className="px-6 py-3 bg-primary text-primary-foreground font-display rounded-md hover:bg-primary/90 transition-colors"
            >
              Continue to Launch
            </button>
          </motion.div>
        </div>
      </PhaseReflection>
    </Layer2Wrapper>
  );
};
