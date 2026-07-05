"use client";

import { useState } from "react";
import { queryDigitalTwinAction } from "@/app/actions";
import { 
  Cpu, Sparkles, TrendingUp, BarChart, 
  Send, HelpCircle, Loader2, Award 
} from "lucide-react";

export default function DigitalTwinPage() {
  const [query, setQuery] = useState("");
  const [twinResponse, setTwinResponse] = useState<string | null>(null);
  const [isQuerying, setIsQuerying] = useState(false);

  const handleQuery = async (e?: React.FormEvent, textQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = textQuery || query;
    if (!finalQuery.trim()) return;

    setIsQuerying(true);
    setTwinResponse(null);
    try {
      const result = await queryDigitalTwinAction(finalQuery);
      setTwinResponse(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsQuerying(false);
    }
  };

  const sampleQuestions = [
    "Why are implant bookings down?",
    "Which procedures generate the highest revenue?",
    "Show conversion insights."
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">AI Clinic Digital Twin</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Query operations intelligence models. The Digital Twin aggregates services, bookings, conversion ratios, and marketing logs.
        </p>
      </div>

      {/* 1. KNOWLEDGE HEALTH SCORE WIDGET */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
        
        <div className="md:col-span-2 text-center md:border-r border-border md:pr-6 space-y-2">
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
            Overall Knowledge Health
          </div>
          
          <div className="relative flex items-center justify-center py-4">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle cx="48" cy="48" r="40" className="stroke-muted fill-none stroke-[8px]" />
              <circle 
                cx="48" 
                cy="48" 
                r="40" 
                className="stroke-primary fill-none stroke-[8px] transition-all"
                strokeDasharray="251.2"
                strokeDashoffset="32.6" // 87% progress
              />
            </svg>
            <div className="absolute text-2xl font-extrabold text-foreground">87%</div>
          </div>
          
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wide border border-emerald-500/20">
            <Award className="w-3.5 h-3.5" /> AI Readiness: Excellent
          </span>
        </div>

        <div className="md:col-span-3 space-y-4 font-semibold text-xs leading-relaxed text-foreground">
          
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Information Coverage:</span>
              <span>91%</span>
            </div>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "91%" }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Outdated Content Ratio:</span>
              <span className="text-rose-500">3%</span>
            </div>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-rose-500 rounded-full" style={{ width: "3%" }} />
            </div>
          </div>

          <div className="flex justify-between items-center bg-muted/20 p-3 rounded-xl border border-dashed border-border/80">
            <div>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
                Open Knowledge Gaps
              </span>
              <span className="text-base font-extrabold text-foreground">18 Missing Topics</span>
            </div>
            
            <div className="text-[10px] font-bold text-primary flex items-center gap-0.5">
              Grade metrics →
            </div>
          </div>

        </div>

      </div>

      {/* 2. Operations Advisor chat */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Chat input on left */}
        <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Cpu className="w-5 h-5 animate-pulse" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Ask Clinic Digital Twin</h3>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Query simulated operations analytics, patient flow blocks, marketing conversion rates, and revenue leaks directly.
          </p>

          <form onSubmit={handleQuery} className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Operational Question</label>
              <textarea
                required
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Why are implant bookings down this month?"
                rows={4}
                className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isQuerying || !query.trim()}
              className="w-full p-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center justify-center gap-1.5 shadow-sm transition-opacity"
            >
              {isQuerying ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Querying Digital Twin...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Query Twin
                </>
              )}
            </button>
          </form>

          {/* Quick templates */}
          <div className="space-y-2 border-t border-border/40 pt-4">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block">Click sample query:</span>
            <div className="flex flex-col gap-2">
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuery(undefined, q)}
                  className="text-left p-2 border rounded-lg text-xs bg-card hover:bg-primary/5 hover:border-primary text-muted-foreground hover:text-foreground font-semibold transition-all duration-150"
                >
                  "{q}"
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output on right */}
        <div className="lg:col-span-7">
          {twinResponse ? (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-4 max-h-[480px] overflow-y-auto select-text animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-primary border-b border-border/40 pb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  Operations Advisory Report
                </span>
              </div>

              <div className="bg-muted/10 p-5 rounded-xl border border-border leading-relaxed text-xs text-foreground font-medium space-y-4">
                {twinResponse.split('\n\n').map((para, i) => {
                  if (para.startsWith('###')) {
                    return <h3 key={i} className="text-sm font-extrabold text-foreground border-b border-border/40 pb-1.5 pt-2">{para.replace('###', '')}</h3>;
                  }
                  if (para.startsWith('**')) {
                    return <div key={i} className="font-extrabold pt-2 text-foreground">{para}</div>;
                  }
                  return <p key={i} className="text-muted-foreground whitespace-pre-wrap">{para}</p>;
                })}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[350px] border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-6 text-muted-foreground bg-muted/10">
              <Cpu className="w-12 h-12 text-muted-foreground/45 mb-2 animate-float" />
              <p className="text-xs font-bold text-foreground">Clinic Twin Advisor Ready</p>
              <p className="text-[10px] max-w-sm mt-1 leading-relaxed">
                Submit an operations query on the left. The AI digital twin aggregates database metrics to diagnose scheduling loops, financial trends, and suggest solutions.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
