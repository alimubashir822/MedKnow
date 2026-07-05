"use client";

import { useState } from "react";
import { 
  Laptop, Smartphone, Tablet, Monitor, 
  Sparkles, CheckCircle2, RefreshCw, Rss, ArrowRight 
} from "lucide-react";

export default function PublishingSimulatorPage() {
  const [implantPrice, setImplantPrice] = useState("3,000");
  const [acceptedInsurance, setAcceptedInsurance] = useState("Delta Dental, Aetna, Cigna, MetLife");
  const [officeHours, setOfficeHours] = useState("Mon-Thu 8am-5pm, Fri 8am-4pm");

  const [activeDeviceTab, setActiveDeviceTab] = useState<"web" | "portal" | "whatsapp" | "kiosk">("web");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(false);

  const triggerSyncUpdate = () => {
    setIsSyncing(true);
    setSyncDone(false);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncDone(true);
    }, 800);
  };

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Multi-Channel Publishing</h1>
          <p className="text-sm text-muted-foreground mt-1">
            "One Knowledge Base. Every Channel." Update your clinic rules once, and they update simultaneously across all digital endpoints.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs bg-muted text-muted-foreground border px-3 py-1.5 rounded-xl font-bold uppercase">
          <Rss className="w-3.5 h-3.5" />
          <span>Universal Sync Enabled</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Central Knowledge Modifier Form */}
        <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-5 h-fit">
          <div className="flex items-center gap-2 text-primary border-b border-border/40 pb-3">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Universal Fact Modifier</h3>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Modify any core clinical parameter below. Clicking 'Publish Updates' pushes the changes through the MedKnow API, syncing them immediately.
          </p>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Implant Cost Range ($)</label>
              <input
                type="text"
                value={implantPrice}
                onChange={(e) => {
                  setImplantPrice(e.target.value);
                  setSyncDone(false);
                }}
                placeholder="3,000"
                className="w-full p-2.5 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Accepted Insurance Providers</label>
              <input
                type="text"
                value={acceptedInsurance}
                onChange={(e) => {
                  setAcceptedInsurance(e.target.value);
                  setSyncDone(false);
                }}
                placeholder="Delta Dental, Aetna"
                className="w-full p-2.5 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Office Hours</label>
              <input
                type="text"
                value={officeHours}
                onChange={(e) => {
                  setOfficeHours(e.target.value);
                  setSyncDone(false);
                }}
                placeholder="Mon-Fri"
                className="w-full p-2.5 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              onClick={triggerSyncUpdate}
              disabled={isSyncing}
              className="w-full p-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center justify-center gap-1.5 shadow-sm transition-opacity"
            >
              {isSyncing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Syncing API channels...
                </>
              ) : (
                "Publish updates everywhere"
              )}
            </button>

            {syncDone && (
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl justify-center animate-in fade-in">
                <CheckCircle2 className="w-3.5 h-3.5" /> API push successful. Endpoints updated.
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Channel Mock Device Viewer */}
        <div className="lg:col-span-7 bg-card border border-border rounded-2xl p-6 shadow-xs flex flex-col justify-between min-h-[480px]">
          
          <div>
            {/* Device tabs selector */}
            <div className="flex border-b border-border mb-6">
              <button
                onClick={() => setActiveDeviceTab("web")}
                className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                  activeDeviceTab === "web" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                }`}
              >
                <Laptop className="w-4 h-4" /> 1. Web Widget
              </button>
              <button
                onClick={() => setActiveDeviceTab("portal")}
                className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                  activeDeviceTab === "portal" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                }`}
              >
                <Tablet className="w-4 h-4" /> 2. Patient Portal
              </button>
              <button
                onClick={() => setActiveDeviceTab("whatsapp")}
                className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                  activeDeviceTab === "whatsapp" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                }`}
              >
                <Smartphone className="w-4 h-4" /> 3. WhatsApp
              </button>
              <button
                onClick={() => setActiveDeviceTab("kiosk")}
                className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
                  activeDeviceTab === "kiosk" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                }`}
              >
                <Monitor className="w-4 h-4" /> 4. Clinic Kiosk
              </button>
            </div>

            {/* Simulated Device Body Container */}
            <div className="bg-muted/10 p-5 rounded-2xl border border-dashed border-border/80 flex items-center justify-center min-h-[300px]">
              
              {/* Web widget view */}
              {activeDeviceTab === "web" && (
                <div className="w-full max-w-sm bg-card border border-border shadow-md rounded-xl overflow-hidden animate-in zoom-in-95 duration-200">
                  <div className="bg-primary p-3 text-white text-[10px] font-bold uppercase tracking-wider flex justify-between items-center">
                    <span>Clinic Assistant Chat</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="p-4 space-y-3 text-[10px]">
                    <div className="bg-muted/30 p-2.5 rounded-lg text-muted-foreground max-w-[85%] leading-relaxed font-semibold">
                      Q: How much do implants cost and what insurance do you accept?
                    </div>
                    <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg text-foreground ml-auto max-w-[90%] leading-relaxed font-semibold relative">
                      Dental implants cost between <strong>${implantPrice}</strong> and $5,000. Accepted insurances include: <strong>{acceptedInsurance}</strong>.
                      <span className="absolute -top-1.5 -left-1.5 bg-primary text-white text-[7px] font-extrabold px-1 rounded">RAG Sync</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Patient portal view */}
              {activeDeviceTab === "portal" && (
                <div className="w-full max-w-md bg-card border border-border shadow-md rounded-xl p-5 animate-in zoom-in-95 duration-200 space-y-4 font-semibold text-xs text-foreground">
                  <div className="border-b pb-2 flex justify-between items-center">
                    <span className="font-extrabold text-foreground text-[10px]">PATIENT PORTAL DASHBOARD</span>
                    <span className="text-[8px] bg-emerald-500/10 text-emerald-600 px-1.5 rounded font-bold uppercase">Authorized</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-[10px]">
                    <div className="p-3 bg-muted/20 border rounded-lg">
                      <span className="text-muted-foreground uppercase text-[8px] block">Implant Procedure</span>
                      <strong className="text-foreground block mt-0.5">${implantPrice} (Est. Copay 20%)</strong>
                    </div>
                    <div className="p-3 bg-muted/20 border rounded-lg">
                      <span className="text-muted-foreground uppercase text-[8px] block">Office Open Hours</span>
                      <strong className="text-foreground block mt-0.5 truncate">{officeHours}</strong>
                    </div>
                  </div>

                  <div className="bg-primary/5 p-3 rounded-lg border text-[10px] leading-relaxed text-muted-foreground">
                    Your portal verifies coverage with accepted insurance plans: <strong className="text-foreground">{acceptedInsurance}</strong>.
                  </div>
                </div>
              )}

              {/* WhatsApp view */}
              {activeDeviceTab === "whatsapp" && (
                <div className="w-[280px] bg-slate-100 border border-slate-300 dark:bg-zinc-950 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-lg p-2.5 relative animate-in zoom-in-95 duration-200">
                  <div className="w-20 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-full mx-auto mb-1.5" /> {/* Notch */}
                  
                  <div className="bg-emerald-600 p-2 text-white text-[9px] font-bold flex justify-between items-center rounded-t-xl">
                    <span>💬 Apex Dental WhatsApp API</span>
                    <span>Online</span>
                  </div>
                  
                  <div className="p-3 space-y-2 text-[9px] min-h-[180px] bg-card rounded-b-xl flex flex-col justify-end">
                    <div className="bg-muted p-2 rounded-lg max-w-[80%] text-muted-foreground font-semibold leading-relaxed">
                      What are your office hours?
                    </div>
                    <div className="bg-emerald-50 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/40 p-2 rounded-lg ml-auto max-w-[85%] text-foreground font-semibold leading-relaxed">
                      Our clinic is open: {officeHours}. Let us know if you need to schedule an appointment!
                    </div>
                  </div>
                </div>
              )}

              {/* Kiosk view */}
              {activeDeviceTab === "kiosk" && (
                <div className="w-full max-w-sm bg-card border-4 border-zinc-700 shadow-xl rounded-lg p-6 text-center animate-in zoom-in-95 duration-200 space-y-4">
                  <div className="text-xs font-bold text-foreground tracking-widest border-b pb-2 uppercase text-primary">
                    🖥️ APEX CLINIC CHECK-IN KIOSK
                  </div>
                  
                  <p className="text-[10px] text-muted-foreground leading-relaxed font-semibold">
                    Touch screen to check in. For general questions, see our instant guidelines summaries:
                  </p>

                  <div className="bg-muted/20 border p-3 rounded-lg text-left text-[9px] space-y-1.5 font-semibold leading-relaxed">
                    <div>• <strong>Hours</strong>: {officeHours}</div>
                    <div>• <strong>Implants Cost</strong>: starting at ${implantPrice}</div>
                    <div>• <strong>Insurances Accepted</strong>: {acceptedInsurance}</div>
                  </div>
                </div>
              )}

            </div>
          </div>

          <div className="text-[10px] text-muted-foreground border-t border-border/40 pt-4 flex items-center justify-between font-semibold">
            <span>Unified RAG endpoint status: <strong className="text-emerald-500">Connected</strong></span>
            <span>API Version: v1.0.4-LTS</span>
          </div>

        </div>

      </div>

    </div>
  );
}
