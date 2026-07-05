"use client";

import { useState } from "react";
import { askStaffAIAction } from "@/app/actions";
import { 
  Terminal, Sparkles, Send, FileText, 
  HelpCircle, Loader2, ShieldCheck 
} from "lucide-react";

export default function StaffChatPage() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "staff" | "assistant"; text: string; source?: string; category?: string }>>([
    { 
      role: "assistant", 
      text: "Welcome to the Staff AI Operations Copilot. Ask me about internal guidelines, clinical forms, sterilization steps, or hazard protocols." 
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleStaffQuery = async (e?: React.FormEvent | null, textQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = textQuery || query;
    if (!finalQuery.trim()) return;

    setMessages(prev => [...prev, { role: "staff", text: finalQuery }]);
    setQuery("");
    setIsLoading(true);

    try {
      const result = await askStaffAIAction(finalQuery);
      setMessages(prev => [...prev, { 
        role: "assistant", 
        text: result.answer, 
        source: result.source,
        category: result.category
      }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const internalShortcuts = [
    "Where is the implant consent form?",
    "Needle-stick or sharps injury protocol?",
    "Autoclave logs requirements?"
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Staff AI Operations Assistant</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Dedicated employee RAG console. Query clinic standard operating procedures (SOPs), safety policies, and internal form paths.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Shortcuts list */}
        <div className="lg:col-span-4 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4 h-fit">
          <div className="flex items-center gap-2 text-primary border-b border-border/40 pb-3">
            <Terminal className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Internal Index Queries</h3>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Quick-click shortcuts to locate compliance logs, sterilization rules, and infection controls policies.
          </p>

          <div className="flex flex-col gap-2.5 pt-2">
            {internalShortcuts.map((shortcut, idx) => (
              <button
                key={idx}
                onClick={() => handleStaffQuery(null, shortcut)}
                className="text-left p-3 border rounded-xl text-xs bg-card hover:bg-primary/5 hover:border-primary text-muted-foreground hover:text-foreground font-semibold transition-all duration-150"
              >
                "{shortcut}"
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Chat Console */}
        <div className="lg:col-span-8 bg-card border border-border rounded-2xl flex flex-col shadow-xs overflow-hidden max-h-[500px]">
          <div className="p-4 bg-muted/20 border-b border-border flex items-center justify-between text-xs font-bold text-foreground">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              SOP Search Engine
            </span>
            <span className="text-[10px] text-muted-foreground uppercase font-bold bg-muted px-2 py-0.5 rounded border">
              Staff-Only Channel
            </span>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[340px] bg-muted/5">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-3 max-w-[85%] animate-in fade-in duration-150 ${
                  msg.role === "staff" ? "ml-auto flex-row-reverse" : ""
                }`}
              >
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs ${
                  msg.role === "staff" ? "bg-primary/10 text-primary" : "bg-emerald-500/10 text-emerald-600"
                }`}>
                  {msg.role === "staff" ? "S" : "AI"}
                </div>

                <div className={`p-3.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                  msg.role === "staff" 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-card border border-border rounded-tl-none shadow-xs text-foreground"
                }`}>
                  <p>{msg.text}</p>
                  
                  {msg.source && (
                    <div className="mt-2.5 pt-2 border-t border-border/40 flex flex-wrap gap-2 justify-between items-center text-[10px]">
                      <span className="text-amber-600 dark:text-amber-400 font-extrabold uppercase tracking-wider block">
                        File path: {msg.source}
                      </span>
                      <span className="bg-primary/10 text-primary text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                        Category: {msg.category}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 max-w-[80%] items-center text-xs text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                Scanning clinic SOP directories...
              </div>
            )}
          </div>

          {/* Form submit */}
          <form onSubmit={handleStaffQuery} className="p-4 border-t border-border bg-card flex gap-2">
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Where is the dental implant consent form?"
              className="flex-1 p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="p-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 shadow-sm transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
