"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FileText, ShieldAlert, Sparkles, Brain, CheckCircle, 
  ArrowRight, PhoneCall, HeartPulse, Clock, Globe 
} from "lucide-react";

export default function MarketingHome() {
  const [demoQuery, setDemoQuery] = useState("Do you accept my insurance?");
  const [demoResponse, setDemoResponse] = useState({
    answer: "Yes, Apex Dental Health Group accepts Delta Dental (both Premier and PPO plans). For basic services like fillings and root canals, Delta Dental usually covers 80%. For major services like crowns and implants, it covers 50%. We do a complimentary benefits check at your first appointment.",
    source: "Insurance Policies & Accepted Providers.pdf",
    confidence: 98
  });
  const [isTyping, setIsTyping] = useState(false);

  const sampleQueries = [
    {
      q: "Do you accept my insurance?",
      a: "Yes, Apex Dental Health Group accepts Delta Dental (both Premier and PPO plans). For basic services like fillings and root canals, Delta Dental usually covers 80%. For major services like crowns and implants, it covers 50%. We do a complimentary benefits check at your first appointment.",
      src: "Insurance Policies & Accepted Providers.pdf",
      conf: 98
    },
    {
      q: "How much does a dental implant cost?",
      a: "A dental implant at Apex Dental typically ranges from $3,000 to $5,000 per implant. This cost varies based on bone grafting requirements and the type of final crown selected. Some insurances cover up to 50% of the surgical component.",
      src: "Service Catalog: Dental Implants",
      conf: 95
    },
    {
      q: "What should I do before root canal surgery?",
      a: "Avoid solid food for 4 hours prior if sedation is requested. Take pre-procedure pain relievers if in active discomfort, brush your teeth, and discuss any local anesthetic resistance with Dr. Chen prior to starting.",
      src: "Procedure Guidelines: Root Canal Therapy",
      conf: 97
    }
  ];

  const handleQueryChange = (qIndex: number) => {
    setIsTyping(true);
    setDemoQuery(sampleQueries[qIndex].q);
    setTimeout(() => {
      setDemoResponse({
        answer: sampleQueries[qIndex].a,
        source: sampleQueries[qIndex].src,
        confidence: sampleQueries[qIndex].conf
      });
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24 border-b border-border/20 bg-linear-to-b from-primary/5 via-transparent to-transparent">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-secondary/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wide uppercase animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering modern clinics
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            The AI Knowledge Platform for{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-secondary bg-clip-text text-transparent">
              Modern Healthcare
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Train once. Answer patients everywhere. Turn clinic documents, doctor bios, insurance policies, and website content into trusted AI patient assistants.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/studio"
              className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/95 transition-all duration-200 shadow-lg hover:shadow-xl hover:translate-y-[-1px] flex items-center gap-2"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl bg-card border border-border font-bold text-foreground hover:bg-muted/50 transition-all duration-200 shadow-sm"
            >
              Book Demo
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto pt-12 border-t border-border/30">
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-foreground">70%</div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Phone Call Reduction</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-foreground">&lt; 1s</div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Average AI Response Time</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-foreground">100%</div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">HIPAA Compliant</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-foreground">98.4%</div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Patient Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="text-primary text-xs font-bold uppercase tracking-wider">Live Sandbox</div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Not another general chatbot. Official Clinic Knowledge.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                General AI models guess. MedKnow AI answers strictly using your clinic's approved doctor biographies, treatment recovery guidelines, and insurance parameters.
              </p>
              
              <div className="space-y-3 pt-4">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block">Click a patient query to test:</span>
                <div className="flex flex-col gap-2.5">
                  {sampleQueries.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQueryChange(idx)}
                      className={`w-full text-left p-3 rounded-lg text-sm border font-medium transition-all duration-200 ${
                        demoQuery === item.q 
                          ? "bg-primary/5 border-primary text-primary" 
                          : "bg-card border-border hover:border-muted-foreground/40 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      "{item.q}"
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden glass">
                {/* Demo Header */}
                <div className="bg-muted px-4 py-3 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Apex Dental AI Assistant
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    🔒 Clinic Data Only
                  </div>
                </div>

                {/* Demo Chat Window */}
                <div className="p-6 space-y-6 min-h-[300px] flex flex-col justify-between">
                  
                  {/* Patient Message */}
                  <div className="flex flex-col items-end space-y-1">
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none px-4 py-2.5 text-sm max-w-[85%] font-medium">
                      {demoQuery}
                    </div>
                    <span className="text-[10px] text-muted-foreground">Patient Question</span>
                  </div>

                  {/* AI Response */}
                  <div className="flex flex-col items-start space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                      🤖 MedKnow AI Responder
                    </span>
                    
                    {isTyping ? (
                      <div className="bg-muted rounded-2xl rounded-tl-none p-4 max-w-[85%] flex gap-1 items-center">
                        <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce delay-100" />
                        <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce delay-200" />
                      </div>
                    ) : (
                      <div className="bg-muted rounded-2xl rounded-tl-none p-4 text-sm leading-relaxed text-foreground max-w-[85%] font-medium space-y-3.5 shadow-xs border border-border/55">
                        <p>{demoResponse.answer}</p>
                        
                        {/* Citation block */}
                        <div className="border-t border-border/40 pt-2 flex.col sm:flex sm:items-center sm:justify-between text-[11px] text-muted-foreground gap-3">
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-foreground bg-border px-1.5 py-0.5 rounded text-[9px] uppercase">
                              Source
                            </span>
                            <span className="underline italic max-w-[200px] truncate">
                              {demoResponse.source}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-1 mt-1.5 sm:mt-0">
                            <span>Confidence:</span>
                            <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                              {demoResponse.confidence}%
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary text-xs font-bold uppercase tracking-wider">Enterprise Modules</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Features Tailored for Medical Practices
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything your medical administrative staff needs to control, edit, audit, and analyze the clinical knowledge deployed to patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">AI Knowledge Studio</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Upload PDFs, policies, pamphlets, treatment brochures, and website pages. Our indexer converts them to searchable clinical snippets.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Procedure Explainer</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Trains AI on prep protocols, recovery timelines, risks, and post-op guidelines so patients get direct clinical instructions instead of general web advice.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Director Approval Workflow</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Medical Directors have absolute control. Edit articles and approve content updates before the AI is permitted to use them.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Confidence Scores & Routing</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every answer displays a confidence gauge. If it falls below a threshold, the patient is seamlessly connected to the clinic's front desk.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Multi-Language Patient Support</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Instantly answers in Spanish, Mandarin, Arabic, and French, expanding access to care for non-English speaking patients.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="w-12 h-12 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Staff Call Preparation tool</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Staff typing queries on active phone calls receive instant, cited clinic answers so response accuracy remains consistent.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-muted/20 border-t border-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
                Designed for Various Medical Verticals
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Whether you run a local single-practitioner pediatric clinic or manage a network of regional dental groups, MedKnow AI organizes and isolates patient communications.
              </p>
              
              <ul className="space-y-4 font-semibold text-foreground text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span>Dental practices: Answers implant, crown, root canal, and aligners FAQs.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span>Medical specialty clinics: Explains surgical prep, pre-op, and post-op care.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span>Private hospitals: Integrates accepted insurance networks and provider lists.</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border p-8 rounded-2xl relative">
              <div className="absolute top-4 right-4 text-xs font-bold text-muted-foreground uppercase bg-muted px-2.5 py-0.5 rounded-full border">
                Case Study
              </div>
              
              <div className="space-y-4">
                <span className="text-3xl">🦷</span>
                <h3 className="text-xl font-bold text-foreground">Apex Dental Health</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "By compiling our procedural flyers and insurance listings in the MedKnow AI Studio, our staff reduced telephone call load by 60% in the first two months. Patient satisfaction with wait times skyrocketed."
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-bold text-sm text-foreground">Dr. Sarah Jenkins</div>
                  <div className="text-xs text-muted-foreground">Medical Director, Apex Health Group</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Ready to Automate Clinic Administration?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto font-medium">
          Deploy an intelligent, HIPAA-compliant patient guide in under 10 minutes. Stop writing repetitive emails and answering same-insurance questions.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link
            href="/studio"
            className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-all duration-200 shadow-md"
          >
            Launch Knowledge Studio
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 rounded-xl bg-card border border-border font-bold text-foreground hover:bg-muted/50 transition-all duration-200"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
