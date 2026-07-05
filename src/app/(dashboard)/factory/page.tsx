"use client";

import { useState } from "react";
import { 
  FileText, Sparkles, CheckSquare, GraduationCap, 
  Globe, Share2, Loader2, FileUp 
} from "lucide-react";

export default function FactoryPage() {
  const [sourceName, setSourceName] = useState("Wisdom Teeth Post-Op Guide.pdf");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeAssetTab, setActiveAssetTab] = useState<"sop" | "quiz" | "seo" | "social">("sop");
  
  // Results states
  const [hasGenerated, setHasGenerated] = useState(false);

  const triggerGeneration = () => {
    setIsGenerating(true);
    setHasGenerated(false);
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 1200);
  };

  const mockSop = [
    { title: "Pre-Operative Chair Preparation", desc: "Confirm patient has fasted for 8 hours (if IV conscious sedation). Place surgical suction lines, arrange primary wisdom extraction drill set, and lay out surgical drapes." },
    { title: "Local Anesthesia Delivery", desc: "Assist doctor in delivering local anesthesia block. Prepare nitrous oxide mask at 30% concentration, monitoring patient vitals." },
    { title: "Post-Extraction Gauze & Clot check", desc: "Immediately place sterile gauze over extraction sockets, instructions to bite firmly. Monitor bleeding for 15 minutes before patient discharge." },
    { title: "Surgical Consent Form Check", desc: "Ensure HIPAA signature for wisdom extractions is scanned and tagged to the EHR profile before doctor starts." }
  ];

  const mockQuiz = [
    {
      q: "Q1: What is the primary fasting rule for patients undergoing IV sedation?",
      a: "Answer: Complete fasting (nothing by mouth, including water) for at least 8 hours prior to surgery to prevent aspiration."
    },
    {
      q: "Q2: How long should patients bite on the sterile gauze after extraction?",
      a: "Answer: Firm pressure for at least 45 to 60 minutes. Discard and replace with fresh gauze if bleeding continues."
    },
    {
      q: "Q3: Is carbonated soda recommended during the first 48 hours of recovery?",
      a: "Answer: No. Carbonated beverages, hot liquids, and sucking through straws are strictly prohibited as they can dislodge the surgical blood clot, leading to painful dry sockets."
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">SOP & Content Factory</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Upload medical guide brochures to automatically generate operational SOP checklists, staff onboarding quizzes, and marketing campaign materials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Upload Input */}
        <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4 h-fit">
          <div className="flex items-center gap-2 text-primary">
            <FileUp className="w-5 h-5" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Source Document</h3>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Select an indexed file from your clinic database or specify a manual title. The factory compiles operational and copywriting assets from its clinical guidelines.
          </p>

          <div className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Source Guideline Name</label>
              <input
                type="text"
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <button
              onClick={triggerGeneration}
              disabled={isGenerating || !sourceName.trim()}
              className="w-full p-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center justify-center gap-1.5 shadow-sm transition-opacity"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Generating assets...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  Compile Factory Assets
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side: Compiled Assets Console */}
        <div className="lg:col-span-7">
          {hasGenerated ? (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-6 animate-in fade-in duration-200">
              
              {/* Tabs for Assets */}
              <div className="flex border-b border-border">
                <button
                  onClick={() => setActiveAssetTab("sop")}
                  className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                    activeAssetTab === "sop" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                  }`}
                >
                  <CheckSquare className="w-4 h-4" /> SOP Checklists
                </button>
                <button
                  onClick={() => setActiveAssetTab("quiz")}
                  className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                    activeAssetTab === "quiz" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                  }`}
                >
                  <GraduationCap className="w-4 h-4" /> Staff Quiz
                </button>
                <button
                  onClick={() => setActiveAssetTab("seo")}
                  className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                    activeAssetTab === "seo" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                  }`}
                >
                  <Globe className="w-4 h-4" /> Landing & SEO
                </button>
                <button
                  onClick={() => setActiveAssetTab("social")}
                  className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                    activeAssetTab === "social" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                  }`}
                >
                  <Share2 className="w-4 h-4" /> Social Campaigns
                </button>
              </div>

              {/* Asset content */}
              <div className="space-y-4 text-xs">
                {activeAssetTab === "sop" && (
                  /* SOP Checklist */
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                      Operations Standard Operating Procedure (SOP)
                    </span>
                    <div className="space-y-3">
                      {mockSop.map((item, idx) => (
                        <div key={idx} className="flex gap-3 bg-muted/20 p-4 rounded-xl border">
                          <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 border">
                            {idx + 1}
                          </span>
                          <div>
                            <h4 className="font-extrabold text-foreground">{item.title}</h4>
                            <p className="text-muted-foreground mt-0.5 leading-relaxed font-semibold">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeAssetTab === "quiz" && (
                  /* Quiz Onboarding */
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                      Employee Onboarding & Certification Quiz
                    </span>
                    <div className="space-y-4 bg-muted/20 p-5 rounded-xl border border-dashed">
                      {mockQuiz.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <h4 className="font-extrabold text-foreground">{item.q}</h4>
                          <p className="text-muted-foreground italic font-medium pl-4">{item.a}</p>
                        </div>
                      ))}
                      <div className="border-t border-border pt-3 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        ✓ Answer key compiled. Certified for employee training use.
                      </div>
                    </div>
                  </div>
                )}

                {activeAssetTab === "seo" && (
                  /* SEO Copy */
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                      Landing Page SEO Meta Shards
                    </span>
                    <div className="bg-card border border-border p-5 rounded-xl space-y-4 leading-relaxed font-semibold">
                      <div>
                        <span className="text-muted-foreground uppercase text-[9px] block">Meta Title Tag</span>
                        <p className="text-foreground">Wisdom Teeth Extractions | Apex Dental Health Group</p>
                      </div>
                      <hr className="border-border/40" />
                      <div>
                        <span className="text-muted-foreground uppercase text-[9px] block">Meta Description</span>
                        <p className="text-foreground">Experiencing wisdom tooth pain? Read our clinic guidelines on safe extraction surgery, sedation options, and post-op care rules. Schedule with Apex Dental today.</p>
                      </div>
                      <hr className="border-border/40" />
                      <div>
                        <span className="text-muted-foreground uppercase text-[9px] block">Blog Article Intro Hook</span>
                        <p className="text-foreground">Wisdom teeth removal is a milestone procedure. While the surgery itself is straightforward, recovery depends heavily on adhering to approved clinical post-op care guidelines. Learn what to expect...</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeAssetTab === "social" && (
                  /* Social Posts */
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                      Multi-Channel Copy (Instagram / LinkedIn / Email)
                    </span>
                    <div className="space-y-4 font-semibold leading-relaxed">
                      <div className="bg-card border border-border p-4 rounded-xl relative">
                        <span className="absolute -top-2 left-4 bg-muted border px-1.5 rounded text-[8px] font-extrabold uppercase text-muted-foreground">
                          Instagram Post
                        </span>
                        <p className="text-foreground">🦷 Thinking about your wisdom teeth? Don't wait for pain to start! At Apex Dental, Dr. Sarah Jenkins performs gentle extractions under conscious sedation. Check our profile link to read our complete post-op guide! #ApexDental #WisdomTeeth #DentalCare</p>
                      </div>
                      <div className="bg-card border border-border p-4 rounded-xl relative">
                        <span className="absolute -top-2 left-4 bg-muted border px-1.5 rounded text-[8px] font-extrabold uppercase text-muted-foreground">
                          Email Newsletter Template
                        </span>
                        <p className="text-foreground"><strong>Subject: What to expect before your Wisdom Teeth surgery</strong><br/><br/>Dear Patient,<br/>Preparing for extractions doesn't have to be stressful. Remember to fast for 8 hours if sedation is requested, wear comfortable clothing, and have a driver arranged. Check out our certified guidelines here...</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="h-full min-h-[350px] border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-6 text-muted-foreground bg-muted/10">
              <FileText className="w-12 h-12 text-muted-foreground/45 mb-2 animate-float" />
              <p className="text-xs font-bold text-foreground">SOP & Content Factory Ready</p>
              <p className="text-[10px] max-w-sm mt-1 leading-relaxed">
                Provide a guideline document name on the left and click 'Compile' to automatically create quizzes, SOP checklists, and SEO landing copy sharded from your medical files.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
