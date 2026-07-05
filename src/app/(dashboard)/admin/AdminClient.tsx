"use client";

import { useState } from "react";
import { Organization, AuditLog } from "@/lib/initialData";
import { updateOrgBrandingAction } from "@/app/actions";
import { 
  Settings, ShieldAlert, Palette, Layers, 
  Search, Eye, HelpCircle, FileCheck, CheckCircle 
} from "lucide-react";

interface AdminClientProps {
  org: Organization;
  auditLogs: AuditLog[];
}

export default function AdminClient({ org, auditLogs }: AdminClientProps) {
  const [activeTab, setActiveTab] = useState<"branding" | "multi-tenant" | "audit">("branding");
  
  // Branding form states
  const [name, setName] = useState(org.name);
  const [logo, setLogo] = useState(org.logo || "🩺 MedKnow AI");
  const [primaryColor, setPrimaryColor] = useState(org.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(org.secondaryColor);
  const [welcomeMessage, setWelcomeMessage] = useState(org.welcomeMessage);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Audit state
  const [auditSearch, setAuditSearch] = useState("");

  // Handle branding save
  const handleSaveBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      await updateOrgBrandingAction({
        name,
        logo,
        primaryColor,
        secondaryColor,
        welcomeMessage
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  // Handle multi-tenant switch simulation
  const handleSwitchTenant = async (tenantName: string, welcomeText: string, color1: string, color2: string) => {
    setIsSaving(true);
    try {
      await updateOrgBrandingAction({
        name: tenantName,
        logo: "🩺 MedKnow AI",
        primaryColor: color1,
        secondaryColor: color2,
        welcomeMessage: welcomeText
      });
      setName(tenantName);
      setPrimaryColor(color1);
      setSecondaryColor(color2);
      setWelcomeMessage(welcomeText);
      alert(`Switched workspace context to tenant: ${tenantName}. All databases and UI colors updated!`);
      window.location.reload();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  // Filter audit logs
  const filteredAudits = auditLogs.filter(log => 
    log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.details.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.userEmail.toLowerCase().includes(auditSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Settings Navigation */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("branding")}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
            activeTab === "branding"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Clinic Branding & AI Settings
        </button>
        <button
          onClick={() => setActiveTab("multi-tenant")}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
            activeTab === "multi-tenant"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Multi-Tenant Switcher (Simulation)
        </button>
        <button
          onClick={() => setActiveTab("audit")}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
            activeTab === "audit"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          HIPAA Compliance Audit Logs
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === "branding" ? (
        
        /* 1. BRANDING PANEL */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Settings Form */}
          <form onSubmit={handleSaveBranding} className="lg:col-span-7 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-primary border-b border-border/40 pb-3">
              <Palette className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">Branding & Identity Customizer</h3>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Clinic Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Logo Title</label>
                  <input
                    type="text"
                    required
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Primary Brand Color (Hex)</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-10 h-10 border rounded-lg bg-card cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      required
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="flex-1 p-2.5 rounded-xl border border-border bg-card text-xs text-foreground font-mono focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Secondary Brand Color (Hex)</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="w-10 h-10 border rounded-lg bg-card cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      required
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="flex-1 p-2.5 rounded-xl border border-border bg-card text-xs text-foreground font-mono focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">AI Assistant Welcome Header</label>
                <textarea
                  required
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <span className="text-[9px] text-muted-foreground block mt-1">
                  This intro bubble is displayed when patients open a new chat session.
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 shadow-sm"
              >
                {isSaving ? "Saving..." : "Save Brand Settings"}
              </button>

              {saveSuccess && (
                <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 animate-pulse">
                  <CheckCircle className="w-4 h-4" /> Save Successful!
                </span>
              )}
            </div>
          </form>

          {/* Visual Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Visual Palette Preview
              </span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] text-muted-foreground">Primary Color Accent</span>
                  <div 
                    style={{ backgroundColor: primaryColor }}
                    className="h-16 rounded-xl border flex items-center justify-center font-bold text-xs text-white shadow-xs"
                  >
                    Primary Button
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-muted-foreground">Secondary Color Accent</span>
                  <div 
                    style={{ backgroundColor: secondaryColor }}
                    className="h-16 rounded-xl border flex items-center justify-center font-bold text-xs text-white shadow-xs"
                  >
                    Secondary Tag
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      ) : activeTab === "multi-tenant" ? (
        
        /* 2. MULTI-TENANT WORKSPACE SWITCHER */
        <div className="space-y-6 max-w-3xl">
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-primary">
              <Layers className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">Multi-Tenant Clinic Workspaces</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              MedKnow AI is a multi-tenant enterprise SaaS. Click any specialty template clinic below to immediately switch database context, re-brand colors, and change active doctor directories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Tenant 1: Dental */}
            <div className="bg-card border border-border p-6 rounded-2xl space-y-4 flex flex-col justify-between hover:shadow-sm transition-all">
              <div className="space-y-2">
                <span className="text-2xl">🦷</span>
                <h4 className="font-extrabold text-sm text-foreground">Apex Dental Group</h4>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Configures color themes to deep sky blue & teal. Preloads root canal treatments, implant specialists, and Delta Dental policies.
                </p>
              </div>
              <button
                onClick={() => handleSwitchTenant(
                  "Apex Dental Health Group", 
                  "Welcome to Apex Dental Health Assistant. I am trained on our clinic's specific services, procedures, doctors, and office policies. How can I help you today?",
                  "#0284c7",
                  "#0d9488"
                )}
                className="w-full p-2 bg-primary text-primary-foreground font-bold text-[10px] rounded-xl hover:opacity-90 transition-opacity"
              >
                Apply Dental Workspace
              </button>
            </div>

            {/* Tenant 2: Pediatrics */}
            <div className="bg-card border border-border p-6 rounded-2xl space-y-4 flex flex-col justify-between hover:shadow-sm transition-all">
              <div className="space-y-2">
                <span className="text-2xl">🧸</span>
                <h4 className="font-extrabold text-sm text-foreground">Little Hearts Pediatrics</h4>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Configures color themes to bright purple & rose. Preloads child checkups, pediatric immunization schedules, and state Medicaid plans.
                </p>
              </div>
              <button
                onClick={() => handleSwitchTenant(
                  "Little Hearts Pediatric Care", 
                  "Hello! I am the Little Hearts Pediatric Medical Assistant. Ask me about checkups, school immunizations, doctor bios, and Medicaid guidelines.",
                  "#8b5cf6",
                  "#ec4899"
                )}
                className="w-full p-2 bg-primary text-primary-foreground font-bold text-[10px] rounded-xl hover:opacity-90 transition-opacity"
              >
                Apply Pediatric Workspace
              </button>
            </div>

            {/* Tenant 3: Cardiology Surgery */}
            <div className="bg-card border border-border p-6 rounded-2xl space-y-4 flex flex-col justify-between hover:shadow-sm transition-all">
              <div className="space-y-2">
                <span className="text-2xl">❤️</span>
                <h4 className="font-extrabold text-sm text-foreground">CardioWest Surgery</h4>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Configures color themes to dark crimson & grey. Preloads cardiac bypass prep schedules, fasting, cardiologist profiles, and Blue Shield plans.
                </p>
              </div>
              <button
                onClick={() => handleSwitchTenant(
                  "CardioWest Surgical Specialists", 
                  "Welcome to CardioWest. Ask me questions about pre-operative fasting rules, coronary bypass surgery prep, and post-op care guides.",
                  "#be123c",
                  "#4b5563"
                )}
                className="w-full p-2 bg-primary text-primary-foreground font-bold text-[10px] rounded-xl hover:opacity-90 transition-opacity"
              >
                Apply Surgical Workspace
              </button>
            </div>

          </div>
        </div>
      ) : (
        
        /* 3. AUDIT LOGS PANEL */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">HIPAA Audit Logs Database</h3>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
                placeholder="Search audit trail..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none"
              />
            </div>

          </div>

          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/30 text-xs font-bold text-muted-foreground">
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">Action</th>
                    <th className="p-4">Details</th>
                    <th className="p-4 text-right">User Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-xs font-medium text-foreground">
                  {filteredAudits.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center p-8 text-muted-foreground">
                        No audit records match your query.
                      </td>
                    </tr>
                  ) : (
                    filteredAudits.map((log) => (
                      <tr key={log.id} className="hover:bg-muted/10 transition-colors">
                        <td className="p-4 text-muted-foreground font-mono">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span className="bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-bold uppercase tracking-wider px-2 py-0.5 rounded text-[9px]">
                            {log.action}
                          </span>
                        </td>
                        <td className="p-4 font-semibold text-foreground max-w-sm truncate" title={log.details}>
                          {log.details}
                        </td>
                        <td className="p-4 text-right text-muted-foreground font-mono">
                          {log.userEmail}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
