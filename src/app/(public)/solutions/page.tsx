import Link from "next/link";
import { CheckCircle2, ChevronRight, Stethoscope, Heart, Building, GraduationCap } from "lucide-react";

export default function SolutionsPage() {
  return (
    <div className="w-full min-h-screen py-16 md:py-24 space-y-24">
      {/* Intro Header */}
      <section className="max-w-4xl mx-auto text-center px-4 space-y-6">
        <span className="text-primary text-xs font-bold uppercase tracking-widest bg-primary/5 p-2 rounded-full border border-primary/10">
          Tailored Clinical Workflows
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          AI Solutions Built for Every Medical Specialty
        </h1>
        <p className="text-lg text-muted-foreground font-medium">
          MedKnow AI isolates your medical documentation, training separate secure vectors for various department policies, languages, and scheduling constraints.
        </p>
      </section>

      {/* Grid of Verticals */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Dental Clinics */}
        <div className="bg-card border border-border p-8 rounded-2xl space-y-6 shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Heart className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Dental Practices</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Answer the standard barrage of queries: "Do you accept Delta Dental?", "How much is an implant?", "What can I eat after a root canal?". Convert brochures into cited answers.
            </p>
          </div>
          <ul className="space-y-2 text-xs font-medium text-foreground">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Copays & Insurance coverage</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Post-operative soft food guidelines</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Dentist specialty & language matches</li>
          </ul>
        </div>

        {/* Hospital Groups */}
        <div className="bg-card border border-border p-8 rounded-2xl space-y-6 shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400">
            <Building className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Hospitals & Clinics</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Integrate multi-department patient guides. Filter routing by departments (Cardiology, Pediatrics, Orthopedics) and accepted insurance providers.
            </p>
          </div>
          <ul className="space-y-2 text-xs font-medium text-foreground">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Department routing filters</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Multi-doctor directory search</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Clinic scheduling integrations</li>
          </ul>
        </div>

        {/* Specialized Surgeries */}
        <div className="bg-card border border-border p-8 rounded-2xl space-y-6 shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Specialized Centers</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Deploy pre-operative preparation guidelines (fasting, clothing, driver arrangements) and postoperative safety checklists to mitigate surgical complications.
            </p>
          </div>
          <ul className="space-y-2 text-xs font-medium text-foreground">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Pre-op fasting checklists</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Pain management protocols</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Surgical risk and consent forms</li>
          </ul>
        </div>

      </section>

      {/* Benefits Block */}
      <section className="bg-muted/30 py-20 border-y border-border/20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-primary text-xs font-bold uppercase tracking-wider">Clinical Impact</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Simplify Administrative Overhead</h2>
            <p className="text-muted-foreground leading-relaxed">
              Every day, reception desks spend hours answering repetitive questions about parking, accepted insurances, and doctor availability. By delegating these queries to a cited, HIPAA-compliant AI agent, you free up hours for clinical patient intake.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-1 border-l-2 border-primary pl-4">
                <span className="text-2xl font-extrabold text-foreground">60%</span>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Fewer Reception Emails</p>
              </div>
              <div className="space-y-1 border-l-2 border-primary pl-4">
                <span className="text-2xl font-extrabold text-foreground">10 Min</span>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Deployment setup time</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-card p-6 rounded-2xl border border-border shadow-xs flex gap-4 items-start">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Automated Patient Education</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Deliver approved procedure outlines immediately, making patient preps much more reliable.
                </p>
              </div>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border shadow-xs flex gap-4 items-start">
              <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Doctor Acceptance Matching</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  AI dynamically matches the patient's language and symptoms to the appropriate physician directory.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto text-center px-4 space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold">Build Your Cited Clinic Assistant Today</h2>
        <div className="flex justify-center gap-4">
          <Link href="/studio" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-95 shadow-sm">
            Launch Knowledge Studio
          </Link>
          <Link href="/contact" className="px-6 py-3 border border-border bg-card font-semibold rounded-xl hover:bg-muted/50">
            Book Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
