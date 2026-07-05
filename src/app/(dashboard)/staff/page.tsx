"use client";

import { useState } from "react";
import { 
  generateServiceContentAction,
  askClinicAIAction
} from "@/app/actions";
import { 
  PhoneCall, FileEdit, Sparkles, Send, 
  BookOpen, HeartHandshake, Loader2, ClipboardCheck 
} from "lucide-react";

export default function StaffUtilitiesPage() {
  const [activeTab, setActiveTab] = useState<"phone" | "copywriter">("phone");

  // Call assistant states
  const [patientQuestion, setPatientQuestion] = useState("");
  const [assistantScript, setAssistantScript] = useState<string | null>(null);
  const [assistantCitation, setAssistantCitation] = useState("");
  const [assistantConfidence, setAssistantConfidence] = useState(0);
  const [isAnswering, setIsAnswering] = useState(false);

  // Content writer states
  const [newService, setNewService] = useState("");
  const [generatedMaterials, setGeneratedMaterials] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Run phone assistant query
  const handlePhoneQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientQuestion.trim()) return;

    setIsAnswering(true);
    try {
      const response = await askClinicAIAction(patientQuestion);
      setAssistantScript(response.answer);
      setAssistantCitation(response.citations);
      setAssistantConfidence(response.confidence);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnswering(false);
    }
  };

  // Run content generation
  const handleGenerateContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newService.trim()) return;

    setIsGenerating(true);
    try {
      const results = await generateServiceContentAction(newService);
      setGeneratedMaterials(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Staff AI Utilities</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Empower clinic teams with co-pilot tools for front-desk phone assistance and marketing content generation.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border border-border rounded-xl p-1 bg-card w-fit">
        <button
          onClick={() => setActiveTab("phone")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "phone"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          AI Phone Call Prep
        </button>
        <button
          onClick={() => setActiveTab("copywriter")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "copywriter"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileEdit className="w-3.5 h-3.5" />
          AI Content Generator
        </button>
      </div>

      {/* Panels */}
      {activeTab === "phone" ? (
        
        /* 1. PHONE CALL PREP ASSISTANT */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Query Form */}
          <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <PhoneCall className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">Live Reception Co-Pilot</h3>
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              Quickly query your clinic documents while on a phone call. The assistant searches your active databases and drafts a cited script to read to the caller.
            </p>

            <form onSubmit={handlePhoneQuery} className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">What is the caller asking?</label>
                <textarea
                  required
                  value={patientQuestion}
                  onChange={(e) => setPatientQuestion(e.target.value)}
                  placeholder="e.g. Do you accept Cigna insurance and how much is an implant consultation?"
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isAnswering || !patientQuestion.trim()}
                className="w-full p-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-opacity text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                {isAnswering ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Searching knowledge...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Generate Script Response
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Response Output */}
          <div className="lg:col-span-7">
            {assistantScript ? (
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-4 animate-in fade-in slide-in-from-right-1 duration-150">
                <div className="flex justify-between items-center border-b border-border/40 pb-3">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1">
                    ✨ Recommended Script
                  </span>
                  
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>Confidence:</span>
                    <span className={`font-extrabold ${
                      assistantConfidence >= 90 ? "text-emerald-500" : "text-amber-500"
                    }`}>
                      {assistantConfidence}%
                    </span>
                  </div>
                </div>

                <div className="bg-muted/30 p-4 rounded-xl border border-dashed border-border leading-relaxed text-xs text-foreground font-semibold relative">
                  <span className="absolute -top-2.5 left-4 bg-card px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider text-muted-foreground border">
                    Read Script
                  </span>
                  "{assistantScript}"
                </div>

                {assistantCitation && (
                  <div className="text-[10px] text-muted-foreground flex items-center gap-1.5 pt-2">
                    <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="font-bold text-foreground">Clinic Reference Source:</span>
                    <span className="italic underline">{assistantCitation}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full min-h-[250px] border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-6 text-muted-foreground">
                <ClipboardCheck className="w-10 h-10 text-muted-foreground/45 mb-2" />
                <p className="text-xs font-semibold">Ready to draft scripts</p>
                <p className="text-[10px] max-w-xs mt-1">Submit a patient question on the left to get a recommended reply instantly.</p>
              </div>
            )}
          </div>

        </div>
      ) : (
        
        /* 2. AI CONTENT COPYWRITER */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Creator Form */}
          <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <FileEdit className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">Clinical Content Writer</h3>
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              Adding a new healthcare service? Enter the service name and our AI writer will immediately compile Patient FAQs, SEO landing copy, meta tags, and social media announcements.
            </p>

            <form onSubmit={handleGenerateContent} className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">New Service Title</label>
                <input
                  type="text"
                  required
                  value={newService}
                  onChange={(e) => setNewService(e.target.value)}
                  placeholder="e.g. Porcelain Veneers, Teeth Whitening"
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating || !newService.trim()}
                className="w-full p-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-opacity text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Generating Copywriting...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate Clinical Materials
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Copywriter Output */}
          <div className="lg:col-span-7">
            {generatedMaterials ? (
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-4 max-h-[500px] overflow-y-auto select-text animate-in fade-in slide-in-from-right-1 duration-150">
                <div className="flex justify-between items-center border-b border-border/40 pb-3">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1">
                    📝 Generated Marketing Materials
                  </span>
                </div>

                <div className="bg-muted/10 p-5 rounded-xl border leading-relaxed text-xs text-foreground font-medium space-y-4 prose prose-invert max-w-none">
                  {generatedMaterials.split('\n\n').map((para, i) => {
                    if (para.startsWith('###')) {
                      return <h3 key={i} className="text-sm font-extrabold text-foreground border-b border-border/40 pb-1.5 pt-2">{para.replace('###', '')}</h3>;
                    }
                    if (para.startsWith('####')) {
                      return <h4 key={i} className="text-xs font-bold text-primary uppercase tracking-wider pt-1">{para.replace('####', '')}</h4>;
                    }
                    return <p key={i} className="text-muted-foreground whitespace-pre-wrap">{para}</p>;
                  })}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[250px] border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-6 text-muted-foreground">
                <Sparkles className="w-10 h-10 text-muted-foreground/45 mb-2 animate-pulse" />
                <p className="text-xs font-semibold">Copywriting Generator Ready</p>
                <p className="text-[10px] max-w-xs mt-1">Submit a new service name on the left to generate patient guides and social posts.</p>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
