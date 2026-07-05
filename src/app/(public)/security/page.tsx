import { Shield, Lock, EyeOff, FileCheck, CheckCircle2 } from "lucide-react";

export default function SecurityPage() {
  return (
    <div className="w-full min-h-screen py-16 md:py-24 space-y-16 max-w-5xl mx-auto px-4">
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-primary text-xs font-bold uppercase tracking-widest bg-primary/5 p-2 rounded-full border border-primary/10">
          Medical Trust & Protection
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          HIPAA-Compliant AI Knowledge Security
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-medium">
          Healthcare organizations require the highest grade of data isolation. MedKnow AI safeguards patient records, clinical guides, and audits every edit.
        </p>
      </div>

      {/* Grid of Security features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
        
        <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg">HIPAA Compliance Shield</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All conversational logs are encrypted in transit and at rest. We automatically redact Protected Health Information (PHI) like SSNs, credit cards, and addresses.
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-teal-500/10 rounded-lg flex items-center justify-center text-teal-600 dark:text-teal-400">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg">Tenant Vector Isolation</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your clinic documents are vectorized and stored in a designated, completely separate vector database namespace. AI queries will never cross-leak to other tenants.
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <FileCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg">Compliance Audit Logs</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every file upload, FAQ addition, doctor bio modification, and article approval is logged with the staff email, timestamp, and action description.
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-rose-500/10 rounded-lg flex items-center justify-center text-rose-600 dark:text-rose-400">
            <EyeOff className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg">Anonymized Analytics</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Analytics dashboards collect only aggregate counts of medical questions, search terms, and satisfaction ratings. Individual patient details are omitted.
          </p>
        </div>

      </div>

      {/* Compliance standards table */}
      <div className="bg-muted/20 border border-border p-8 rounded-2xl space-y-6">
        <h3 className="text-xl font-bold">Supported Standards & Safeguards</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>AES-256 Data Encryption at Rest</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>TLS 1.3 Encryption in Transit</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Business Associate Agreement (BAA) Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>SOC2 Type II Assessed Infrastructure</span>
          </div>
        </div>
      </div>
    </div>
  );
}
