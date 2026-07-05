"use client";

import { useState } from "react";
import { 
  ShieldAlert, Sparkles, HelpCircle, FileCheck, 
  Search, ClipboardCheck, ArrowRight, Loader2 
} from "lucide-react";

export default function QualityPage() {
  const [activeTab, setActiveTab] = useState<"auditor" | "competitor">("auditor");
  const [isScanning, setIsScanning] = useState(false);
  const [scanFinished, setScanFinished] = useState(false);

  const runAuditScan = () => {
    setIsScanning(true);
    setScanFinished(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanFinished(true);
    }, 1500);
  };

  const outdatedDocs = [
    { name: "Office Policies and Fees.docx", age: "392 days old", issue: "Requires review of copay pricing updates.", fix: "Upload fresh policy doc" },
    { name: "Medicaid Pediatric Dental Guideline (2024)", age: "185 days old", issue: "Medicaid standard copay limits updated.", fix: "Sync with state portals" }
  ];

  const duplicates = [
    { item1: "Q: Do you accept my insurance?", item2: "Q: Accepted insurance policies list?", similarity: "91% semantic duplicate" }
  ];

  const competitors = [
    {
      name: "Peak Family Dentistry",
      missingServices: "Invisalign Clear Aligners, Micro-surgical endodontics",
      missingFaqs: "Payment plan configurations, pediatric nitrous sedation details",
      seo: "Target keyword 'pediatric dentist sedation near me'. Publish blog comparing Invisalign vs metal brackets."
    },
    {
      name: "Downtown Medical Clinic Group",
      missingServices: "Advanced surgical implants placement, Pediatric clinic",
      missingFaqs: "Implant cost ranges, pediatric dentist bio summaries",
      seo: "Target keyword 'molar implant surgery'. Write guide on 'Surgical bone grafting recovery timelines'."
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Quality & Competitive Intel</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review medical documentation updates, locate duplicated patient FAQ nodes, and audit local clinic competitors.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border border-border bg-card p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("auditor")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "auditor" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          AI Quality Checker
        </button>
        <button
          onClick={() => setActiveTab("competitor")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "competitor" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          Competitive Intelligence
        </button>
      </div>

      {activeTab === "auditor" ? (
        
        /* 1. QUALITY CHECKER */
        <div className="space-y-6">
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-base font-bold flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-primary" />
                Trigger Weekly Quality Audit
              </h3>
              <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
                Scan all vector documents, website URLs, and doctor profiles. The AI automatically flags broken links, duplicates, expired insurance listings, and outdated SOP guidelines.
              </p>
            </div>
            
            <button
              onClick={runAuditScan}
              disabled={isScanning}
              className="w-full md:w-auto px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl text-xs flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Auditing indexes...
                </>
              ) : (
                "Run Quality Checker"
              )}
            </button>
          </div>

          {(isScanning || scanFinished) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
              
              {/* Outdated Doc report */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-4">
                <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit">
                  ⚠️ Outdated Documents ({outdatedDocs.length})
                </span>
                
                <div className="space-y-3">
                  {outdatedDocs.map((doc, idx) => (
                    <div key={idx} className="p-3 bg-muted/20 border rounded-xl text-xs font-semibold leading-relaxed space-y-1">
                      <div className="flex justify-between items-center text-foreground font-extrabold">
                        <span>{doc.name}</span>
                        <span className="text-rose-500 text-[10px]">{doc.age}</span>
                      </div>
                      <p className="text-muted-foreground font-medium text-[11px]">{doc.issue}</p>
                      <button className="text-[10px] text-primary font-bold hover:underline block pt-1">
                        Action: {doc.fix} →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Duplicates and Link Auditor */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-4">
                <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit">
                  🔍 Duplicate FAQ Auditor ({duplicates.length})
                </span>

                <div className="space-y-3 text-xs leading-relaxed">
                  {duplicates.map((dup, idx) => (
                    <div key={idx} className="p-3 bg-muted/20 border rounded-xl space-y-2">
                      <div className="flex justify-between items-center font-extrabold text-amber-600 dark:text-amber-400 text-[10px]">
                        <span>Similiar FAQ entries flagged</span>
                        <span>{dup.similarity}</span>
                      </div>
                      <div className="text-[11px] font-semibold text-foreground space-y-1 pl-2 border-l border-border">
                        <div>Entry 1: {dup.item1}</div>
                        <div>Entry 2: {dup.item2}</div>
                      </div>
                      <button className="text-[10px] text-primary font-bold hover:underline block">
                        Action: Merge duplicates into single RAG block →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>
      ) : (
        
        /* 2. COMPETITIVE INTELLIGENCE */
        <div className="space-y-6">
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">Local Competitor Comparison Matrix</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              MedKnow AI monitors local clinic listings and generates recommendations comparing your clinic's services and FAQs against local competitors to highlight missing marketing topics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitors.map((comp, idx) => (
              <div key={idx} className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4 hover:shadow-sm transition-all flex flex-col justify-between">
                
                <div className="space-y-4">
                  <h4 className="font-extrabold text-sm text-foreground">⚔️ Competitor: {comp.name}</h4>
                  
                  <div className="space-y-3 text-xs font-semibold leading-relaxed">
                    <div className="space-y-0.5">
                      <span className="text-muted-foreground uppercase text-[9px] block">Missing Services (They don't offer)</span>
                      <p className="text-foreground">{comp.missingServices}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-muted-foreground uppercase text-[9px] block">Missing FAQs (Not covered on their site)</span>
                      <p className="text-foreground">{comp.missingFaqs}</p>
                    </div>
                    <div className="space-y-1 bg-primary/5 p-3 rounded-xl border border-primary/25">
                      <span className="text-primary uppercase text-[9px] block font-bold tracking-wider">Targeted SEO Recommendations</span>
                      <p className="text-muted-foreground font-medium text-[11px]">{comp.seo}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/40">
                  <button className="text-[10px] text-primary font-bold hover:underline flex items-center gap-1">
                    Generate Competitor SEO articles for our clinic <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
