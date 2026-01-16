import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useSDLC } from "../SDLCContext";
import { Layer2Wrapper, PhaseContextCard, InteractionArea, PhaseReflection, ConsequenceSurface } from "../Layer2Wrapper";

interface DevelopmentPhaseProps {
  onComplete: () => void;
}

type Stage = "context" | "interaction" | "reflection";

interface DevTicket {
  id: string;
  title: string;
  status: "backlog" | "blocked" | "in-progress" | "done";
  issue?: string;
  resolution?: "clarify" | "assume" | "patch" | null;
  daysAdded: number;
}

export const DevelopmentPhase = ({ onComplete }: DevelopmentPhaseProps) => {
  const [stage, setStage] = useState<Stage>("context");
  const [tickets, setTickets] = useState<DevTicket[]>([]);
  const [currentTicket, setCurrentTicket] = useState<DevTicket | null>(null);
  const [completedCount, setCompletedCount] = useState(0);
  const [showEscalation, setShowEscalation] = useState(false);
  
  const { project, addDecision, addUXDebt, addRoleImpact, consumeTimeline, addComplexity, triggerEscalation, getVisibleDebt } = useSDLC();

  // Generate tickets based on accumulated debt
  useEffect(() => {
    const baseTickets: DevTicket[] = [
      { id: "auth", title: "Implement Authentication", status: "backlog", daysAdded: 0 },
      { id: "dashboard", title: "Build Dashboard View", status: "backlog", daysAdded: 0 },
      { id: "search", title: "Search Functionality", status: "backlog", daysAdded: 0 },
      { id: "export", title: "Data Export Feature", status: "backlog", daysAdded: 0 },
    ];
    
    // Add issues based on prior debt
    const requirementDebt = project.uxDebt.filter(d => d.source === "Requirements");
    const designDebt = project.uxDebt.filter(d => d.source === "Design");
    
    if (requirementDebt.length > 0) {
      baseTickets[1].issue = "Requirements unclear - what data goes on dashboard?";
      baseTickets[1].status = "blocked";
    }
    
    if (designDebt.length > 0) {
      baseTickets[2].issue = "No design spec - what should results look like?";
      baseTickets[2].status = "blocked";
    }
    
    if (project.complexity > 20) {
      baseTickets[3].issue = "Export format not specified - CSV? Excel? PDF?";
      baseTickets[3].status = "blocked";
    }
    
    setTickets(baseTickets);
  }, [project.uxDebt, project.complexity]);

  const handleTicket = useCallback((ticket: DevTicket) => {
    if (ticket.status === "blocked") {
      setCurrentTicket(ticket);
    } else if (ticket.status === "backlog") {
      // Auto-complete non-blocked tickets
      setTickets(prev => prev.map(t => 
        t.id === ticket.id ? { ...t, status: "done" as const } : t
      ));
      setCompletedCount(prev => prev + 1);
    }
  }, []);

  const resolveTicket = useCallback((resolution: "clarify" | "assume" | "patch") => {
    if (!currentTicket) return;
    
    const daysAdded = resolution === "clarify" ? 3 : resolution === "assume" ? 1 : 2;
    
    setTickets(prev => prev.map(t => 
      t.id === currentTicket.id 
        ? { ...t, status: "done" as const, resolution, daysAdded } 
        : t
    ));
    
    if (resolution === "assume") {
      addUXDebt({
        source: "Development",
        type: "assumption",
        description: `${currentTicket.title}: Developer interpretation may not match intent`,
        visibility: "hidden"
      });
      
      addRoleImpact({
        role: "qa",
        pain: `Will test ${currentTicket.title} against unclear criteria`,
        intensity: 3
      });
    }
    
    if (resolution === "patch") {
      addUXDebt({
        source: "Development",
        type: "patch",
        description: `${currentTicket.title}: Quick fix applied - technical debt added`,
        visibility: "hidden"
      });
      
      addComplexity(5);
    }
    
    consumeTimeline(daysAdded);
    setCompletedCount(prev => prev + 1);
    setCurrentTicket(null);
    
    // Trigger escalation after 3rd blocker
    const blockedResolved = tickets.filter(t => t.resolution).length;
    if (blockedResolved >= 2 && project.timeline < 50) {
      setShowEscalation(true);
      triggerEscalation();
    }
  }, [currentTicket, tickets, project.timeline, addUXDebt, addRoleImpact, addComplexity, consumeTimeline, triggerEscalation]);

  const completeDevelopment = useCallback(() => {
    const assumptions = tickets.filter(t => t.resolution === "assume").length;
    const patches = tickets.filter(t => t.resolution === "patch").length;
    const clarified = tickets.filter(t => t.resolution === "clarify").length;
    
    addDecision(
      "Development",
      `${clarified} clarified, ${assumptions} assumed, ${patches} patched`,
      assumptions + patches > clarified ? "Velocity prioritized over certainty" : undefined
    );
    
    setStage("reflection");
  }, [tickets, addDecision]);

  const startInteraction = () => setStage("interaction");
  
  const blockedTickets = tickets.filter(t => t.status === "blocked");
  const doneTickets = tickets.filter(t => t.status === "done");

  if (stage === "context") {
    const hasBlockers = project.uxDebt.filter(d => 
      d.source === "Requirements" || d.source === "Design"
    ).length > 0;
    
    return (
      <Layer2Wrapper stage="context" phase="Development">
        <PhaseContextCard>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground text-lg uppercase tracking-wide"
          >
            Phase 4 of 7
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight"
          >
            Development
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <p className="text-xl text-foreground/80">
              Design is handed off. Development begins. The team starts building.
            </p>
            
            {hasBlockers && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="bg-friction/10 border border-friction/30 rounded-lg p-4 text-left"
              >
                <p className="text-friction font-medium mb-2">Incoming blockers detected</p>
                <p className="text-sm text-muted-foreground">
                  Earlier decisions created gaps. Developers will encounter questions that weren't answered in discovery, requirements, or design.
                </p>
              </motion.div>
            )}
            
            <div className="text-left bg-card/50 border border-border rounded-lg p-6 space-y-4">
              <p className="text-muted-foreground">
                <span className="text-foreground font-medium">The situation:</span> Sprint starts with 4 tickets. 
                Some will proceed smoothly. Some will hit blockers from earlier phases.
              </p>
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            onClick={startInteraction}
            className="mt-8 px-8 py-4 bg-secondary text-secondary-foreground font-display text-lg rounded-md hover:bg-secondary/80 transition-colors"
          >
            Start development
          </motion.button>
        </PhaseContextCard>
      </Layer2Wrapper>
    );
  }

  if (stage === "interaction") {
    return (
      <Layer2Wrapper stage="interaction" phase="Development">
        <InteractionArea>
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-display font-semibold text-foreground">
                Sprint Board
              </h2>
              <p className="text-muted-foreground">
                Work the tickets. Handle blockers as they surface.
              </p>
            </div>
            
            {/* Escalation */}
            {showEscalation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-friction/10 border border-friction rounded-lg p-6"
              >
                <p className="text-friction font-display font-medium mb-2">🔥 Escalation</p>
                <p className="text-sm text-muted-foreground mb-2">
                  "Multiple blockers are slowing development. We're falling behind schedule. 
                  Can we get stakeholder clarity on these issues?"
                </p>
                <p className="text-xs text-friction/70">
                  — This escalation is now visible to project leadership
                </p>
              </motion.div>
            )}
            
            {/* Blocker modal */}
            {currentTicket && (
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
                    <span className="text-xs text-friction uppercase tracking-wide">Blocked</span>
                    <h3 className="text-xl font-display font-semibold text-foreground mt-2">
                      {currentTicket.title}
                    </h3>
                    <p className="text-muted-foreground mt-2">{currentTicket.issue}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-sm text-foreground font-medium">How do you proceed?</p>
                    
                    <button
                      onClick={() => resolveTicket("clarify")}
                      className="w-full p-4 text-left rounded-lg border border-relief/30 bg-relief/5 hover:bg-relief/10 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-relief">Go back and clarify</span>
                        <span className="text-xs text-muted-foreground">+3 days</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Get clear answers from stakeholders. Takes time but builds correctly.</p>
                    </button>
                    
                    <button
                      onClick={() => resolveTicket("assume")}
                      className="w-full p-4 text-left rounded-lg border border-clarity/30 bg-clarity/5 hover:bg-clarity/10 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-clarity">Make an assumption</span>
                        <span className="text-xs text-muted-foreground">+1 day</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Interpret intent and build. May not match expectations.</p>
                    </button>
                    
                    <button
                      onClick={() => resolveTicket("patch")}
                      className="w-full p-4 text-left rounded-lg border border-friction/30 bg-friction/5 hover:bg-friction/10 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-friction">Quick patch</span>
                        <span className="text-xs text-muted-foreground">+2 days</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Workaround that works for now. Technical debt added.</p>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
            
            {/* Ticket board */}
            <div className="grid md:grid-cols-2 gap-4">
              {tickets.map((ticket, index) => (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleTicket(ticket)}
                  className={`p-5 rounded-lg border transition-all ${
                    ticket.status === "done"
                      ? "bg-relief/5 border-relief/30"
                      : ticket.status === "blocked"
                        ? "bg-friction/5 border-friction/30 cursor-pointer hover:border-friction"
                        : "bg-card border-border cursor-pointer hover:border-muted-foreground"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display font-medium text-foreground">{ticket.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      ticket.status === "done" 
                        ? "bg-relief/20 text-relief"
                        : ticket.status === "blocked"
                          ? "bg-friction/20 text-friction"
                          : "bg-muted text-muted-foreground"
                    }`}>
                      {ticket.status === "done" ? "Done" : ticket.status === "blocked" ? "Blocked" : "Ready"}
                    </span>
                  </div>
                  
                  {ticket.issue && ticket.status === "blocked" && (
                    <p className="text-sm text-friction/80 mt-2">{ticket.issue}</p>
                  )}
                  
                  {ticket.resolution && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Resolved via: <span className="text-foreground capitalize">{ticket.resolution}</span>
                      {ticket.daysAdded > 0 && ` (+${ticket.daysAdded}d)`}
                    </p>
                  )}
                  
                  {ticket.status === "backlog" && (
                    <p className="text-xs text-muted-foreground mt-2">Click to complete</p>
                  )}
                </motion.div>
              ))}
            </div>
            
            {/* Status and actions */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                <span className="text-foreground font-mono">{doneTickets.length}/4</span> complete · 
                <span className="text-friction font-mono"> {blockedTickets.length}</span> blocked
              </div>
              
              <button
                onClick={completeDevelopment}
                disabled={doneTickets.length < 4}
                className="px-6 py-3 bg-primary text-primary-foreground font-display rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
              >
                Complete Development
              </button>
            </div>
          </div>
        </InteractionArea>
      </Layer2Wrapper>
    );
  }

  // Reflection
  const assumptions = tickets.filter(t => t.resolution === "assume").length;
  const patches = tickets.filter(t => t.resolution === "patch").length;
  
  return (
    <Layer2Wrapper stage="reflection" phase="Development">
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
              Development encountered blockers from earlier phases. 
              {blockedTickets.length > 0 && ` ${blockedTickets.length} tickets were blocked by upstream gaps.`}
              {assumptions > 0 && ` ${assumptions} were resolved by assumption.`}
              {patches > 0 && ` ${patches} required workarounds.`}
            </p>
          </motion.div>
          
          {assumptions > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <ConsequenceSurface
                title="Assumptions become features"
                description="When developers interpret unclear requirements, their interpretation becomes the product. If it doesn't match expectations, it's discovered in testing or by users."
                roleImpacts={[
                  { role: "QA", pain: "Testing against unclear criteria" },
                  { role: "PM", pain: "May discover mismatch in demo" },
                  { role: "Client", pain: "May see something unexpected at launch" }
                ]}
              />
            </motion.div>
          )}
          
          {showEscalation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="bg-friction/5 border border-friction/20 rounded-lg p-4"
            >
              <p className="text-friction font-medium mb-2">Escalation was triggered</p>
              <p className="text-sm text-muted-foreground">
                Stakeholders now know development is behind schedule. Future discussions will reference this delay. 
                Trust erodes slightly. Buffer disappears.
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
              Why this surfaced now
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Development is where all upstream decisions become concrete. Every skip in discovery, 
              every vague requirement, every quick design choice—they all surface here as blockers, 
              questions, and delays.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="pt-6 border-t border-border"
          >
            <p className="text-foreground/60 text-sm mb-6">
              Code reveals what words concealed.
            </p>
            <button
              onClick={onComplete}
              className="px-6 py-3 bg-primary text-primary-foreground font-display rounded-md hover:bg-primary/90 transition-colors"
            >
              Continue to Testing
            </button>
          </motion.div>
        </div>
      </PhaseReflection>
    </Layer2Wrapper>
  );
};
