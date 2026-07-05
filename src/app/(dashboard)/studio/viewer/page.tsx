"use client";

import { useState } from "react";
import { 
  FileText, Sparkles, Send, ShieldAlert, 
  HelpCircle, Loader2, ArrowLeftRight, CheckCircle2 
} from "lucide-react";

export default function DocumentViewerPage() {
  const [query, setQuery] = useState("");
  const [isAnswering, setIsAnswering] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; text: string; sectionId?: string }>>([
    { role: "assistant", text: "Hello! I am your AI Document Copilot. Ask me anything about the 'Clinical Guidelines: Dental Implants (OS-2026)' guideline on the left." }
  ]);

  // Track highlighted paragraph
  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(null);

  const documentSections = [
    {
      id: "sec-scope",
      title: "1. Scope & Patient Indications",
      content: "This clinical guideline defines parameters for titanium implant fixture surgery. Standard indications include replacing single or multiple missing teeth to restore normal masticatory function. Active periodontal disease must be treated and resolved prior to placing implants."
    },
    {
      id: "sec-density",
      title: "2. Bone Density Requirements",
      content: "Prior to fixture surgery, a CBCT scan must confirm adequate alveolar bone volume. The minimum acceptable local bone density is 350 Hounsfield Units (HU). Patients below 350 HU must undergo initial autogenous or synthetic bone grafting, healing for at least 3-4 months."
    },
    {
      id: "sec-depth",
      title: "3. Surgical Depth Parameters",
      content: "Standard fixture placements use a surgical depth of 4.3mm. Core drilling speed must not exceed 2,000 RPM under continuous sterile saline irrigation to prevent local thermal bone necrosis. Standard implant fixture length ranges from 10mm to 13mm."
    },
    {
      id: "sec-integration",
      title: "4. Healing & Osseointegration",
      content: "Total biological bone fusion (osseointegration) requires 3 to 6 months of healing before final prosthetic loading. Standard composite crown restorations should only be placed once stability values (ISQ) exceed 70 during checkups."
    }
  ];

  const handleDocumentQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userText = query.trim();
    setChatMessages(prev => [...prev, { role: "user", text: userText }]);
    setQuery("");
    setIsAnswering(true);

    setTimeout(() => {
      let reply = "I couldn't locate specific sections inside this document matching your query. Try asking about bone density, surgical depth, or healing integration.";
      let matchedId = null;

      const lowerText = userText.toLowerCase();
      if (lowerText.includes("density") || lowerText.includes("hu") || lowerText.includes("volume")) {
        reply = "Section 2 specifies that a CBCT scan must confirm adequate alveolar volume. The minimum acceptable local bone density is 350 Hounsfield Units (HU). Patients below this need initial bone grafting.";
        matchedId = "sec-density";
      } else if (lowerText.includes("depth") || lowerText.includes("rpm") || lowerText.includes("fixture")) {
        reply = "Section 3 states standard surgical depth is 4.3mm. Core drilling speed must not exceed 2,000 RPM to avoid local thermal bone necrosis.";
        matchedId = "sec-depth";
      } else if (lowerText.includes("heal") || lowerText.includes("osseo") || lowerText.includes("month") || lowerText.includes("loading")) {
        reply = "Section 4 notes that total biological bone fusion (osseointegration) requires 3 to 6 months of healing prior to mounting the final prosthetic crown.";
        matchedId = "sec-integration";
      } else if (lowerText.includes("periodontal") || lowerText.includes("scope") || lowerText.includes("indication")) {
        reply = "Section 1 outlines that standard indications are to restore masticatory function. Any active periodontal disease must be treated before surgical placements.";
        matchedId = "sec-scope";
      }

      setChatMessages(prev => [...prev, { role: "assistant", text: reply, sectionId: matchedId || undefined }]);
      setActiveHighlightId(matchedId);
      setIsAnswering(false);
    }, 800);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      
      {/* Intro Header */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Split-Screen Doc Viewer</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Analyze medical manuals and guidelines. Asking questions highlights the matching source citations instantly.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground border px-3 py-1.5 rounded-xl bg-card">
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Interactive Split Layout</span>
        </div>
      </div>

      {/* Main split viewport */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[500px]">
        
        {/* Left Side: Mock Document PDF Reader */}
        <div className="lg:col-span-6 bg-card border border-border rounded-2xl flex flex-col shadow-xs overflow-hidden">
          <div className="p-4 bg-muted/20 border-b border-border flex items-center justify-between text-xs font-bold text-foreground">
            <span className="flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-rose-500" />
              Clinical_Implant_OS_2026.pdf
            </span>
            <span className="text-[10px] text-muted-foreground font-mono uppercase bg-muted px-2 py-0.5 rounded border">
              Page 1 of 1
            </span>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6 select-text max-h-[500px]">
            <div className="border-b pb-4 space-y-1">
              <h2 className="text-base font-extrabold text-foreground tracking-tight">
                Clinical Guidelines: Dental Implants (OS-2026)
              </h2>
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider block">
                Official Staff Training Guideline | Apex Health Group
              </span>
            </div>

            {/* Document contents mapping */}
            <div className="space-y-5">
              {documentSections.map((sec) => (
                <div 
                  key={sec.id}
                  id={sec.id}
                  className={`p-4 rounded-xl border transition-all duration-300 leading-relaxed text-xs ${
                    activeHighlightId === sec.id
                      ? "bg-amber-500/10 border-amber-500/40 shadow-xs ring-1 ring-amber-500/30 scale-[1.01]"
                      : "bg-muted/10 border-transparent hover:bg-muted/30"
                  }`}
                >
                  <h4 className="font-extrabold text-foreground mb-1 flex items-center justify-between">
                    {sec.title}
                    {activeHighlightId === sec.id && (
                      <span className="text-[9px] bg-amber-500 text-white font-extrabold uppercase px-1.5 py-0.2 rounded animate-pulse">
                        Cited Source
                      </span>
                    )}
                  </h4>
                  <p className="text-muted-foreground font-semibold">{sec.content}</p>
                </div>
              ))}
            </div>

            <div className="text-[10px] text-muted-foreground text-center border-t pt-4 font-mono">
              --- End of Document Index Segment ---
            </div>
          </div>
        </div>

        {/* Right Side: AI Document Chat */}
        <div className="lg:col-span-6 bg-card border border-border rounded-2xl flex flex-col shadow-xs overflow-hidden max-h-[560px]">
          <div className="p-4 bg-muted/20 border-b border-border flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
            <Sparkles className="w-4 h-4 animate-pulse" />
            AI Document Copilot
          </div>

          {/* Bubble list */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[380px] bg-muted/5">
            {chatMessages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-3 max-w-[85%] animate-in fade-in duration-150 ${
                  msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                }`}
              >
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs ${
                  msg.role === "user" ? "bg-primary/10 text-primary" : "bg-emerald-500/10 text-emerald-600"
                }`}>
                  {msg.role === "user" ? "U" : "AI"}
                </div>

                <div className={`p-3.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-card border border-border rounded-tl-none shadow-xs text-foreground"
                }`}>
                  <p>{msg.text}</p>
                  
                  {msg.sectionId && (
                    <div className="mt-2.5 pt-2 border-t border-border/40 flex justify-between items-center text-[10px]">
                      <span className="text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider">
                        Source: {msg.sectionId === "sec-density" ? "Sec 2 (Bone Density)" : msg.sectionId === "sec-depth" ? "Sec 3 (Surgical Depth)" : "Sec 4 (Osseointegration)"}
                      </span>
                      <button 
                        onClick={() => {
                          setActiveHighlightId(msg.sectionId || null);
                          document.getElementById(msg.sectionId || "")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-primary font-extrabold hover:underline"
                      >
                        Highlight text →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isAnswering && (
              <div className="flex gap-3 max-w-[80%] items-center text-xs text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                Analyzing clinical guide text...
              </div>
            )}
          </div>

          {/* Form input */}
          <form onSubmit={handleDocumentQuery} className="p-4 border-t border-border bg-card flex gap-2">
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about bone density, core RPM, surgical depth..."
              className="flex-1 p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={isAnswering || !query.trim()}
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
