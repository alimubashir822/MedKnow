"use client";

import { useState } from "react";
import { importMarketplacePackAction } from "@/app/actions";
import { 
  ShoppingBag, Sparkles, CheckCircle2, ShieldCheck, 
  HelpCircle, Loader2, DollarSign, ArrowUpRight 
} from "lucide-react";

export default function MarketplacePage() {
  const [activeImports, setActiveImports] = useState<Record<string, boolean>>({});
  const [isImporting, setIsImporting] = useState<string | null>(null);

  const handleImport = async (packId: string) => {
    setIsImporting(packId);
    try {
      await importMarketplacePackAction(packId);
      setActiveImports(prev => ({ ...prev, [packId]: true }));
    } catch (err) {
      console.error(err);
    } finally {
      setIsImporting(null);
    }
  };

  const templates = [
    {
      id: "pack-ortho",
      title: "Orthodontic Education Library",
      price: "149",
      desc: "Comprehensive Invisalign clear aligners patient guidelines, pricing structures, and post-op tray tracking FAQ sets.",
      features: ["3 Invisalign FAQ sets", "Orthodontia prep rules", "Dr. Jenkins approved guidelines"]
    },
    {
      id: "pack-hipaa",
      title: "HIPAA & Patient Privacy Bundle",
      price: "199",
      desc: "Official legal compliance FAQ templates outlining record release periods, patient consent authorizations, and encrypted data storage audits.",
      features: ["Record release policies", "Encrypted RAG validation checkmarks", "Compliance team verified guidelines"]
    },
    {
      id: "pack-pediatric",
      title: "Pediatric Dentistry FAQ Pack",
      price: "99",
      desc: "Child checkup timelines, low-dose digital x-ray radiation safety parameters, and pediatric sedation guidelines.",
      features: ["2 Pediatric FAQ sets", "Dr. Gonzalez pediatric bios integrations", "Fruit sealant description charts"]
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">AI Knowledge Marketplace</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse and import pre-verified medical knowledge libraries. Elevate your AI coverage instantly with a single click.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-primary border px-3 py-1.5 rounded-xl bg-card font-bold uppercase">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Marketplace Active</span>
        </div>
      </div>

      {/* Grid of packs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((pack) => {
          const isImported = activeImports[pack.id];
          return (
            <div 
              key={pack.id} 
              className={`bg-card border p-6 rounded-2xl shadow-xs flex flex-col justify-between space-y-6 transition-all duration-200 ${
                isImported ? "border-emerald-500/40 bg-emerald-500/[0.01]" : "border-border hover:shadow-sm"
              }`}
            >
              
              <div className="space-y-4">
                {/* Pack Header */}
                <div className="flex justify-between items-start border-b border-border/40 pb-3">
                  <div>
                    <h3 className="font-extrabold text-sm text-foreground">{pack.title}</h3>
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider block mt-0.5">
                      Knowledge Pack Bundle
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-base font-extrabold text-foreground flex items-center justify-end">
                      <DollarSign className="w-3.5 h-3.5 text-primary" />
                      {pack.price}
                    </span>
                    <span className="text-[9px] text-muted-foreground block font-semibold">/ month</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                  {pack.desc}
                </p>

                {/* Features list */}
                <div className="space-y-2 pt-2 text-[10px] font-bold text-foreground">
                  <span className="text-muted-foreground uppercase text-[8px] tracking-wider block mb-1">Items Included:</span>
                  {pack.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Purchase Trigger button */}
              <div className="pt-4 border-t border-border/40">
                {isImported ? (
                  <div className="w-full p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-center font-bold text-xs rounded-xl flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Active & Imported
                  </div>
                ) : (
                  <button
                    onClick={() => handleImport(pack.id)}
                    disabled={isImporting !== null}
                    className="w-full p-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center justify-center gap-1 shadow-sm transition-opacity"
                  >
                    {isImporting === pack.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Importing library data...
                      </>
                    ) : (
                      <>
                        Purchase & Import Pack
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
