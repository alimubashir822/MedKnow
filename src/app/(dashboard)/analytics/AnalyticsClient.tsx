"use client";

import { useState } from "react";
import { addFAQAction } from "@/app/actions";
import { 
  BarChart2, ShieldAlert, CheckCircle, Clock, 
  ChevronRight, Sparkles, X, HelpCircle, Loader2 
} from "lucide-react";

interface GapItem {
  id: string;
  question: string;
  createdAt: string;
}

interface AnalyticsClientProps {
  initialGaps: GapItem[];
  totalQuestionsCount: number;
}

export default function AnalyticsClient({ initialGaps, totalQuestionsCount }: AnalyticsClientProps) {
  const [gaps, setGaps] = useState<GapItem[]>(initialGaps);
  
  // Resolve modal state
  const [selectedGap, setSelectedGap] = useState<GapItem | null>(null);
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("Insurance");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleResolveGap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGap || !answer) return;

    setIsSubmitting(true);
    try {
      // Add as FAQ
      await addFAQAction({
        question: selectedGap.question,
        answer,
        category,
        approved: true,
        approvedBy: "Director Analytics resolution"
      });

      // Filter out of current list
      setGaps(prev => prev.filter(g => g.id !== selectedGap.id));
      setSelectedGap(null);
      setAnswer("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* 1. Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Questions */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-2">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Patient Queries</span>
            <BarChart2 className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-extrabold text-foreground">
            {totalQuestionsCount}
          </div>
          <p className="text-[10px] text-muted-foreground font-semibold">
            +14% volume increase this week
          </p>
        </div>

        {/* Confidence Rate */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-2">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Avg. Confidence</span>
            <Sparkles className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-foreground">
            94.2%
          </div>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
            High accuracy performance
          </p>
        </div>

        {/* Escalation Rate */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-2">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Escalation Rate</span>
            <ShieldAlert className="w-5 h-5 text-rose-500" />
          </div>
          <div className="text-3xl font-extrabold text-foreground">
            5.8%
          </div>
          <p className="text-[10px] text-muted-foreground font-semibold">
            Sent to reception queues
          </p>
        </div>

        {/* Gaps Resolved */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-2">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Knowledge Gaps</span>
            <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-3xl font-extrabold text-foreground">
            {gaps.length} open
          </div>
          <p className="text-[10px] text-muted-foreground font-semibold">
            Requires staff FAQ drafting
          </p>
        </div>

      </div>

      {/* 2. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SVG Bar Chart (Query Volume Trend) */}
        <div className="lg:col-span-8 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">Monthly Query Volume Trend</h3>
            <p className="text-[11px] text-muted-foreground">Aggregate count of active RAG queries answered by the AI agent.</p>
          </div>

          <div className="h-64 flex items-end justify-between pt-6 border-b border-l border-border px-4 relative">
            {/* Grid Lines */}
            <div className="absolute top-[25%] left-0 right-0 border-t border-border/20 border-dashed" />
            <div className="absolute top-[50%] left-0 right-0 border-t border-border/20 border-dashed" />
            <div className="absolute top-[75%] left-0 right-0 border-t border-border/20 border-dashed" />

            {/* Custom SVG Bar rendering */}
            {[
              { label: "Jan", val: 30 },
              { label: "Feb", val: 45 },
              { label: "Mar", val: 65 },
              { label: "Apr", val: 55 },
              { label: "May", val: 80 },
              { label: "Jun", val: 110 },
              { label: "Jul", val: 128 }
            ].map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1 group z-10">
                {/* Tooltip */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute bottom-[90%] bg-foreground text-background text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md pointer-events-none">
                  {bar.val} queries
                </div>

                <div 
                  style={{ height: `${(bar.val / 130) * 180}px` }}
                  className="w-10 sm:w-12 bg-linear-to-t from-primary/75 to-primary rounded-t-lg transition-all duration-300 group-hover:scale-y-[1.03] group-hover:shadow-md cursor-pointer"
                />
                
                <span className="text-[10px] text-muted-foreground font-semibold mt-1">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* SVG Area Chart (Confidence Distribution) */}
        <div className="lg:col-span-4 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">Confidence Shards</h3>
            <p className="text-[11px] text-muted-foreground">Confidence level groupings for AI completions.</p>
          </div>

          <div className="h-64 flex items-end justify-around pt-6 border-b border-border relative">
            <div className="absolute top-[33%] left-0 right-0 border-t border-border/20 border-dashed" />
            <div className="absolute top-[66%] left-0 right-0 border-t border-border/20 border-dashed" />

            {/* Area chart slices */}
            {[
              { range: "90-99%", count: 18, color: "bg-emerald-500" },
              { range: "70-89%", count: 5, color: "bg-amber-500" },
              { range: "< 70%", count: 1, color: "bg-rose-500" }
            ].map((slice, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3">
                <span className="text-[10px] font-extrabold text-foreground">{slice.count} answers</span>
                
                <div 
                  style={{ height: `${(slice.count / 20) * 140}px` }}
                  className={`w-14 ${slice.color} rounded-t-md opacity-85 hover:opacity-100 transition-opacity cursor-pointer`}
                />

                <span className="text-[10px] text-muted-foreground font-bold tracking-tight">
                  {slice.range}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Knowledge Gaps Inbox */}
      <div className="bg-card border border-border rounded-2xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-border bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-500 animate-pulse" />
            <h3 className="font-extrabold text-sm text-foreground uppercase tracking-wider">
              Clinical Knowledge Gaps ({gaps.length})
            </h3>
          </div>
          <span className="text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold px-2 py-0.5 rounded border border-amber-500/20 uppercase tracking-wider">
            Draft Required
          </span>
        </div>

        <div className="divide-y divide-border/60">
          {gaps.length === 0 ? (
            <div className="p-12 text-center text-xs text-muted-foreground">
              🎉 Outstanding! No unanswered queries found. The AI is fully trained on all patient questions!
            </div>
          ) : (
            gaps.map((gap) => (
              <div key={gap.id} className="p-5 flex items-center justify-between gap-6 hover:bg-muted/10 transition-colors">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    Patient query: <span className="font-extrabold">"{gap.question}"</span>
                  </p>
                  <span className="text-[9px] text-muted-foreground block">
                    Logged: {new Date(gap.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedGap(gap)}
                  className="flex items-center gap-0.5 text-xs font-bold text-primary hover:underline shrink-0"
                >
                  Resolve Gap <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* GAP RESOLUTION MODAL */}
      {selectedGap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setSelectedGap(null)} />
          
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 relative shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-extrabold flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-primary" />
                Resolve Knowledge Gap
              </h3>
              <button onClick={() => setSelectedGap(null)} className="p-1 rounded hover:bg-muted">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleResolveGap} className="space-y-4">
              <div className="space-y-1.5 bg-muted/40 p-4 rounded-xl border border-border">
                <span className="text-[9px] font-extrabold text-muted-foreground uppercase tracking-wider block">
                  Patient Question Asked
                </span>
                <p className="text-xs text-foreground font-extrabold">
                  "{selectedGap.question}"
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">
                  Clinic Approved Answer
                </label>
                <textarea
                  required
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Provide the clinical fact to resolve this question. The AI will learn this answer instantly..."
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 border border-border rounded-xl bg-card text-xs"
                >
                  <option value="Insurance">Insurance</option>
                  <option value="Policies">Policies</option>
                  <option value="Patient Guides">Patient Guides</option>
                  <option value="Doctors">Doctors</option>
                  <option value="Pricing">Pricing</option>
                </select>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedGap(null)}
                  className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Resolving...
                    </>
                  ) : (
                    "Publish FAQ Response"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
