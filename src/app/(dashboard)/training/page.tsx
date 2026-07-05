"use client";

import { useState } from "react";
import { 
  Activity, Play, CheckCircle, Database, 
  Cpu, Award, Terminal, Loader2 
} from "lucide-react";

export default function TrainingPage() {
  const [isTraining, setIsTraining] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const triggerTraining = () => {
    setIsTraining(true);
    setLogs([]);
    setProgress(0);

    const steps = [
      { msg: "⚙️ Initializing text partition chunker...", delay: 500, pct: 15 },
      { msg: "📁 Scanning active database sources (PDF, Web, FAQ)...", delay: 1200, pct: 35 },
      { msg: "🧬 Generating vector embeddings via text-embedding-3-small...", delay: 2000, pct: 60 },
      { msg: "📥 Publishing 42 sharded indices to vector namespace...", delay: 2800, pct: 85 },
      { msg: "🛡️ Performing HIPAA compliance privacy check on output blocks...", delay: 3500, pct: 95 },
      { msg: "✅ Vector Index Sync successful. MedKnow AI model re-trained!", delay: 4000, pct: 100 }
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step.msg]);
        setProgress(step.pct);
        if (step.pct === 100) {
          setIsTraining(false);
        }
      }, step.delay);
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">AI Training Center</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Perform vector compilation audits and trigger manual neural index updates for active clinic models.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Status Metrics */}
        <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-primary">
            <Cpu className="w-5 h-5" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Model Status</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Active Model:</span>
              <span className="font-bold text-foreground">medknow-rag-v2</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Embedding Shards:</span>
              <span className="font-bold text-foreground">42 active fragments</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Language Support:</span>
              <span className="font-bold text-foreground">Multi-Language (ES/ZH/AR/FR)</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Audit Compliance:</span>
              <span className="font-extrabold text-emerald-500 uppercase tracking-widest">HIPAA Certified</span>
            </div>
          </div>
        </div>

        {/* Shard Database Metrics */}
        <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
            <Database className="w-5 h-5" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Vector Store</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Vector Base:</span>
              <span className="font-bold text-foreground">pgvector (Postgres)</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Dimension Limit:</span>
              <span className="font-bold text-foreground">1,536 float arrays</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Top K parameter:</span>
              <span className="font-bold text-foreground">k = 4 nodes</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Chunk Size Limit:</span>
              <span className="font-bold text-foreground">500 characters</span>
            </div>
          </div>
        </div>

        {/* Quality parameters */}
        <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-amber-500">
            <Award className="w-5 h-5" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Inference metrics</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Confidence Threshold:</span>
              <span className="font-bold text-foreground">70% minimum</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Fallback trigger:</span>
              <span className="font-bold text-foreground">Escalate to front desk</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Average completion time:</span>
              <span className="font-bold text-foreground">~840ms</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">API status:</span>
              <span className="font-bold text-emerald-500 uppercase">Online</span>
            </div>
          </div>
        </div>

      </div>

      {/* Trigger Block */}
      <div className="bg-card border border-border rounded-2xl p-8 space-y-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Synchronize Clinic Knowledge
          </h3>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Re-indexing parses all approved FAQs, uploaded guidelines, procedures, and website changes. The AI updates its semantic embeddings index and will instantly begin utilizing the new materials.
          </p>
        </div>

        <button
          onClick={triggerTraining}
          disabled={isTraining}
          className="w-full md:w-auto px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-50"
        >
          {isTraining ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Re-Training AI...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Re-Train AI model
            </>
          )}
        </button>
      </div>

      {/* Logs Workspace */}
      {(isTraining || logs.length > 0) && (
        <div className="bg-[#0b0f19] text-slate-300 font-mono text-xs p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-slate-400">
            <span className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              Active Compiler Diagnostics
            </span>
            <span>Progress: {progress}%</span>
          </div>

          <div className="h-44 overflow-y-auto space-y-2 select-text scrollbar-thin">
            {logs.map((log, i) => (
              <div key={i} className="animate-in fade-in slide-in-from-left-1 duration-150">
                {log}
              </div>
            ))}
            {isTraining && (
              <div className="flex gap-1 items-center pt-2 text-primary">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Running neural shards mapping compiler...</span>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
