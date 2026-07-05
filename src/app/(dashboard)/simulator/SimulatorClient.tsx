"use client";

import { useState } from "react";
import { SimulationLog } from "@/lib/initialData";
import { evaluateSimulationAction } from "@/app/actions";
import { 
  Sparkles, ShieldCheck, HeartPulse, GraduationCap, 
  Send, User, Clock, CheckCircle2, Loader2, Play 
} from "lucide-react";

interface SimulatorClientProps {
  initialLogs: SimulationLog[];
}

export default function SimulatorClient({ initialLogs }: SimulatorClientProps) {
  const [logs, setLogs] = useState<SimulationLog[]>(initialLogs);
  const [activeTab, setActiveTab] = useState<"practice" | "scorecards">("practice");

  // Selection states
  const [selectedPersona, setSelectedPersona] = useState<number>(0);
  const [staffResponse, setStaffResponse] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Result scorecard states
  const [cardResult, setCardResult] = useState<{
    empathyScore: number;
    accuracyScore: number;
    complianceScore: number;
    feedback: string;
  } | null>(null);

  const personas = [
    {
      title: "Nervous Patient Scared of Implant Placement",
      prompt: "I am super nervous about my upcoming dental implant surgery tomorrow. My friend told me it's extremely painful because you drill directly into the jaw bone. Is this true? How much will it hurt and what will you do to keep me comfortable?",
      suggestedFacts: "anesthesia, Dr. Jenkins' 1,500+ placements, numbed, osseointegration, soft foods post-op"
    },
    {
      title: "Agitated Patient Disputing Aetna Copay",
      prompt: "I just got a pre-determination notification for my root canal showing a $300 copay. My insurance covers basic work at 100%! I refuse to pay this. Why is there a copay, and can you check my records to waive it immediately?",
      suggestedFacts: "80% coverage under Aetna basic, copay is 20%, complimentary benefits verification, check records on secure phone call"
    },
    {
      title: "Mom Inquiring about Pediatric Sedation",
      prompt: "My 6-year-old needs three composite fillings, and Dr. Gonzalez suggested nitrous oxide. I am really worried about sedating my child. Is laughing gas safe, how does it make them feel, and are there any long-term risks?",
      suggestedFacts: "nitrous oxide is 100% safe, fruit mask, wears off in 5 minutes, monitored by Dr. Gonzalez"
    }
  ];

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffResponse.trim()) return;

    setIsEvaluating(true);
    setCardResult(null);

    try {
      const result = await evaluateSimulationAction(
        personas[selectedPersona].title,
        staffResponse.trim()
      );

      setCardResult(result);
      
      // Prepend to local logs history list
      const tempLog: SimulationLog = {
        id: `sim-temp-${Date.now()}`,
        persona: personas[selectedPersona].title,
        staffResponse: staffResponse.trim(),
        empathyScore: result.empathyScore,
        accuracyScore: result.accuracyScore,
        complianceScore: result.complianceScore,
        feedback: result.feedback,
        createdAt: new Date().toISOString()
      };
      setLogs(prev => [tempLog, ...prev]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 70) return "text-amber-500 bg-amber-500/10 border-amber-500/20";
    return "text-rose-500 bg-rose-500/10 border-rose-500/20";
  };

  return (
    <div className="space-y-6">
      
      {/* Navigation tabs */}
      <div className="flex border border-border bg-card p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("practice")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "practice"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Play className="w-3.5 h-3.5" />
          Interactive Arena
        </button>
        <button
          onClick={() => setActiveTab("scorecards")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "scorecards"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          Trainee Scorecards ({logs.length})
        </button>
      </div>

      {activeTab === "practice" ? (
        
        /* 1. TRAINING PRACTICE INTERFACE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Practice Work Space */}
          <div className="lg:col-span-7 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-6">
            
            {/* Choose Persona */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Select Training Case</label>
              <select
                value={selectedPersona}
                onChange={(e) => {
                  setSelectedPersona(Number(e.target.value));
                  setStaffResponse("");
                  setCardResult(null);
                }}
                className="w-full p-2.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {personas.map((p, idx) => (
                  <option key={idx} value={idx}>{p.title}</option>
                ))}
              </select>
            </div>

            {/* Patient Prompt bubble */}
            <div className="space-y-2 bg-muted/40 p-5 rounded-2xl border relative">
              <span className="absolute -top-2.5 left-4 bg-card border px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider text-muted-foreground">
                Virtual Patient Question
              </span>
              <p className="text-xs text-foreground font-semibold italic leading-relaxed">
                "{personas[selectedPersona].prompt}"
              </p>
              
              <div className="pt-2 flex flex-wrap gap-2 items-center text-[10px] text-muted-foreground border-t border-border/40 mt-3 font-medium">
                <span>Suggested Clinical Facts:</span>
                <span className="font-mono text-[9px] text-foreground bg-border px-1.5 py-0.5 rounded">
                  {personas[selectedPersona].suggestedFacts}
                </span>
              </div>
            </div>

            {/* Input Response */}
            <form onSubmit={handleEvaluate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Type Your Professional Reply</label>
                <textarea
                  required
                  value={staffResponse}
                  onChange={(e) => setStaffResponse(e.target.value)}
                  placeholder="Draft your clinical response. Try to validate patient fears, present pricing or medical parameters accurately, and avoid asking for secure HIPAA details like SSN..."
                  rows={6}
                  className="w-full p-3 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isEvaluating || !staffResponse.trim()}
                className="w-full p-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center justify-center gap-1.5 shadow-sm transition-opacity"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    AI Analyzing reply metrics...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Submit Response for Evaluation
                  </>
                )}
              </button>
            </form>

          </div>

          {/* Results Scoreboard Panel */}
          <div className="lg:col-span-5">
            {cardResult ? (
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-6 animate-in zoom-in-95 duration-200">
                <div className="flex items-center gap-2 text-primary border-b border-border/40 pb-3">
                  <Sparkles className="w-4 h-4" />
                  <h3 className="font-extrabold text-sm uppercase tracking-wider">Trainee Scorecard</h3>
                </div>

                {/* Score Meters */}
                <div className="grid grid-cols-3 gap-3">
                  
                  {/* Empathy Score */}
                  <div className={`p-3 rounded-xl border text-center space-y-1 ${getScoreColor(cardResult.empathyScore)}`}>
                    <HeartPulse className="w-4 h-4 mx-auto" />
                    <span className="text-[9px] font-bold uppercase tracking-wider block">Empathy</span>
                    <span className="text-xl font-extrabold">{cardResult.empathyScore}%</span>
                  </div>

                  {/* Accuracy Score */}
                  <div className={`p-3 rounded-xl border text-center space-y-1 ${getScoreColor(cardResult.accuracyScore)}`}>
                    <GraduationCap className="w-4 h-4 mx-auto" />
                    <span className="text-[9px] font-bold uppercase tracking-wider block">Accuracy</span>
                    <span className="text-xl font-extrabold">{cardResult.accuracyScore}%</span>
                  </div>

                  {/* Compliance Score */}
                  <div className={`p-3 rounded-xl border text-center space-y-1 ${getScoreColor(cardResult.complianceScore)}`}>
                    <ShieldCheck className="w-4 h-4 mx-auto" />
                    <span className="text-[9px] font-bold uppercase tracking-wider block">HIPAA Saf</span>
                    <span className="text-xl font-extrabold">{cardResult.complianceScore}%</span>
                  </div>

                </div>

                {/* Feedback Box */}
                <div className="bg-muted/30 p-4 rounded-xl border leading-relaxed text-xs">
                  <span className="font-bold text-foreground block mb-1">AI Evaluator Critique</span>
                  <p className="text-muted-foreground font-semibold">{cardResult.feedback}</p>
                </div>

                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Score card logged in active training records.
                </div>

              </div>
            ) : (
              <div className="h-full min-h-[300px] border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-6 text-muted-foreground bg-muted/10">
                <GraduationCap className="w-10 h-10 text-muted-foreground/45 mb-2 animate-bounce" />
                <p className="text-xs font-bold text-foreground">Scorecard Waiting</p>
                <p className="text-[10px] max-w-xs mt-1 leading-relaxed">
                  Submit your professional reply on the left. The AI assessor will grade your response on customer empathy, medical accuracy, and HIPAA privacy.
                </p>
              </div>
            )}
          </div>

        </div>
      ) : (
        
        /* 2. HISTORY LIST LOG */
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-border bg-muted/20 font-bold text-xs uppercase tracking-wider text-muted-foreground">
            Historical Trainee Sessions Log
          </div>

          <div className="divide-y divide-border/60">
            {logs.length === 0 ? (
              <div className="p-12 text-center text-xs text-muted-foreground">
                No past scorecards recorded.
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="p-5 space-y-3 hover:bg-muted/10 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">
                        Training Case
                      </span>
                      <h4 className="text-xs font-bold text-foreground">
                        {log.persona}
                      </h4>
                    </div>

                    {/* Scores row */}
                    <div className="flex gap-2.5 text-[10px] font-bold font-semibold uppercase">
                      <span className={`px-2 py-0.5 rounded border ${getScoreColor(log.empathyScore)}`}>
                        Empathy: {log.empathyScore}%
                      </span>
                      <span className={`px-2 py-0.5 rounded border ${getScoreColor(log.accuracyScore)}`}>
                        Accuracy: {log.accuracyScore}%
                      </span>
                      <span className={`px-2 py-0.5 rounded border ${getScoreColor(log.complianceScore)}`}>
                        Compliance: {log.complianceScore}%
                      </span>
                    </div>
                  </div>

                  <div className="bg-muted/25 p-3 rounded-lg border text-xs text-muted-foreground font-medium leading-relaxed">
                    <strong className="text-foreground">Trainee Response:</strong> "{log.staffResponse}"
                    <hr className="border-border/40 my-2" />
                    <strong className="text-foreground">Critique:</strong> {log.feedback}
                  </div>

                  <span className="text-[9px] text-muted-foreground font-mono block">
                    Session date: {new Date(log.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

    </div>
  );
}
