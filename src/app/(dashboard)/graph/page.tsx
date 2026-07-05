"use client";

import { useState } from "react";
import { 
  GitFork, Stethoscope, Layers, HelpCircle, 
  FileText, ShieldCheck, ArrowRight, Sparkles 
} from "lucide-react";

interface Node {
  id: string;
  label: string;
  type: "root" | "service" | "doctor" | "insurance" | "source" | "faq";
  desc: string;
}

interface Edge {
  from: string;
  to: string;
}

export default function KnowledgeGraphPage() {
  const nodes: Node[] = [
    { id: "root-apex", label: "Apex Dental Group", type: "root", desc: "Central Clinic Knowledge Base" },
    
    // Services
    { id: "srv-implants", label: "Dental Implants", type: "service", desc: "Surgical replacement of missing teeth" },
    { id: "srv-rootcanal", label: "Root Canal Therapy", type: "service", desc: "Saves and repairs infected tooth pulp" },
    { id: "srv-invisalign", label: "Invisalign Aligners", type: "service", desc: "Clear plastic orthodontic aligners" },

    // Doctors
    { id: "doc-sarah", label: "Dr. Sarah Jenkins", type: "doctor", desc: "Harvard graduate, Implant specialist" },
    { id: "doc-marcus", label: "Dr. Marcus Chen", type: "doctor", desc: "UCSF DDS, Endodontics specialist" },
    { id: "doc-eliza", label: "Dr. Eliza Gonzalez", type: "doctor", desc: "Pediatrics dentist specialist" },

    // Insurance
    { id: "ins-delta", label: "Delta Dental", type: "insurance", desc: "PPO & Premier accepted provider" },
    { id: "ins-aetna", label: "Aetna Dental", type: "insurance", desc: "Major treatments covered" },
    { id: "ins-metlife", label: "MetLife Dental", type: "insurance", desc: "Covers 80% of root canals" },

    // Sources
    { id: "src-implant-pdf", label: "Implant Patient Guide.pdf", type: "source", desc: "Brochure uploaded by Dr. Jenkins" },
    { id: "src-rootcanal-pdf", label: "Understanding Root Canals.pdf", type: "source", desc: "Treatment leaflet by Dr. Chen" },

    // FAQs
    { id: "faq-hours", label: "Opening Hours FAQ", type: "faq", desc: "Mon-Thu 8am-5pm, Fri 8am-4pm" },
    { id: "faq-insurance", label: "Accepted Insurances FAQ", type: "faq", desc: "Accepts Delta, Aetna, Cigna, MetLife" }
  ];

  const edges: Edge[] = [
    { from: "root-apex", to: "srv-implants" },
    { from: "root-apex", to: "srv-rootcanal" },
    { from: "root-apex", to: "srv-invisalign" },
    { from: "root-apex", to: "faq-hours" },
    { from: "root-apex", to: "faq-insurance" },

    // Implants mappings
    { from: "srv-implants", to: "doc-sarah" },
    { from: "srv-implants", to: "ins-delta" },
    { from: "srv-implants", to: "ins-aetna" },
    { from: "srv-implants", to: "src-implant-pdf" },

    // Root canal mappings
    { from: "srv-rootcanal", to: "doc-marcus" },
    { from: "srv-rootcanal", to: "ins-metlife" },
    { from: "srv-rootcanal", to: "ins-delta" },
    { from: "srv-rootcanal", to: "src-rootcanal-pdf" },

    // Invisalign mappings
    { from: "srv-invisalign", to: "doc-sarah" },
    { from: "srv-invisalign", to: "ins-delta" },
    { from: "srv-invisalign", to: "ins-aetna" },

    // Doctor details mappings
    { from: "doc-sarah", to: "ins-delta" },
    { from: "doc-sarah", to: "ins-aetna" },
    { from: "doc-marcus", to: "ins-metlife" },
    { from: "doc-eliza", to: "ins-delta" },
    { from: "doc-eliza", to: "ins-aetna" }
  ];

  // Active center node id
  const [centerId, setCenterId] = useState<string>("root-apex");

  const centerNode = nodes.find(n => n.id === centerId) || nodes[0];

  // Find direct connections
  const connectedEdges = edges.filter(e => e.from === centerId || e.to === centerId);
  const connectedNodeIds = new Set(
    connectedEdges.flatMap(e => [e.from, e.to]).filter(id => id !== centerId)
  );

  const connectedNodes = nodes.filter(n => connectedNodeIds.has(n.id));

  const getNodeIcon = (type: string) => {
    switch (type) {
      case "root": return <GitFork className="w-5 h-5 text-primary animate-pulse" />;
      case "service": return <Layers className="w-5 h-5 text-indigo-500" />;
      case "doctor": return <Stethoscope className="w-5 h-5 text-emerald-500" />;
      case "insurance": return <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
      case "source": return <FileText className="w-5 h-5 text-rose-500" />;
      default: return <HelpCircle className="w-5 h-5 text-amber-500" />;
    }
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case "root": return "bg-primary/10 border-primary text-primary";
      case "service": return "bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400";
      case "doctor": return "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400";
      case "insurance": return "bg-teal-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400";
      case "source": return "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400";
      default: return "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400";
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">AI Knowledge Graph</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Explore connected clinical contexts. Every document, doctor, service, and accepted insurance parameter forms a web of neural knowledge tags.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Center Node Inspector */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-primary border-b border-border/40 pb-3">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-bold text-sm uppercase tracking-wider">Entity Inspector</h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl border ${getNodeColor(centerNode.type)}`}>
                  {getNodeIcon(centerNode.type)}
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-foreground">{centerNode.label}</h4>
                  <span className="text-[9px] bg-muted px-1.5 py-0.5 rounded font-bold uppercase tracking-wider text-muted-foreground border">
                    {centerNode.type}
                  </span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                {centerNode.desc}
              </p>
            </div>
          </div>

          {/* Quick List */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Select Center Node</h4>
            <div className="max-h-[220px] overflow-y-auto space-y-1 pr-2">
              {nodes.map(n => (
                <button
                  key={n.id}
                  onClick={() => setCenterId(n.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-left text-xs transition-colors ${
                    centerId === n.id 
                      ? "bg-primary/5 font-semibold text-primary" 
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="truncate">{n.label}</span>
                  <span className="text-[8px] uppercase font-bold text-muted-foreground/60 border px-1 rounded bg-muted/40">
                    {n.type}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Graph Renderer */}
        <div className="lg:col-span-8 bg-card border border-border p-8 rounded-2xl shadow-xs min-h-[450px] flex flex-col justify-between relative overflow-hidden">
          
          <div className="absolute top-4 right-4 text-[10px] font-bold text-muted-foreground uppercase bg-muted px-2.5 py-0.5 rounded-full border">
            Click nodes to trace connections
          </div>

          {/* Graph Connections Chart Area */}
          <div className="flex-1 flex items-center justify-center relative p-8 py-20 min-h-[300px]">
            
            {/* Center Node */}
            <div className="relative z-20 flex flex-col items-center">
              <button 
                className={`p-5 rounded-full border-2 shadow-lg scale-110 flex items-center justify-center transition-all ${getNodeColor(centerNode.type)}`}
              >
                {getNodeIcon(centerNode.type)}
              </button>
              <div className="absolute top-16 whitespace-nowrap bg-foreground text-background text-xs font-bold px-2 py-0.5 rounded border shadow-sm">
                {centerNode.label}
              </div>
            </div>

            {/* Orbiting connected Nodes */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <svg className="absolute w-full h-full pointer-events-none">
                {/* SVG connection lines radiating out from center */}
                {connectedNodes.map((node, i) => {
                  const angle = (i * 2 * Math.PI) / connectedNodes.length;
                  const radius = 130; // Radius of orbit
                  const endX = 250 + radius * Math.cos(angle);
                  const endY = 150 + radius * Math.sin(angle);
                  return (
                    <line
                      key={node.id}
                      x1="50%"
                      y1="50%"
                      x2={`${50 + (radius / 5) * Math.cos(angle)}%`}
                      y2={`${50 + (radius / 3.5) * Math.sin(angle)}%`}
                      className="stroke-border/80 dark:stroke-border/40 stroke-2 stroke-dasharray-[4]"
                      style={{ strokeDasharray: "4 4" }}
                    />
                  );
                })}
              </svg>
            </div>

            {/* Orbital node elements */}
            {connectedNodes.map((node, i) => {
              const angle = (i * 2 * Math.PI) / connectedNodes.length;
              const radius = 120; // Orbit radius in pixels
              const style = {
                transform: `translate(${radius * Math.cos(angle)}px, ${radius * Math.sin(angle)}px)`
              };
              return (
                <div
                  key={node.id}
                  style={style}
                  className="absolute z-20 flex flex-col items-center animate-in zoom-in duration-200"
                >
                  <button
                    onClick={() => setCenterId(node.id)}
                    className={`p-3.5 rounded-full border hover:scale-105 shadow-xs flex items-center justify-center transition-all cursor-pointer pointer-events-auto ${getNodeColor(node.type)}`}
                    title={`Click to center on ${node.label}`}
                  >
                    {getNodeIcon(node.type)}
                  </button>
                  <div className="mt-1 text-[10px] font-bold text-foreground bg-card border px-1.5 py-0.5 rounded shadow-xs">
                    {node.label}
                  </div>
                </div>
              );
            })}

          </div>

          <div className="border-t border-border/40 pt-4 flex justify-between items-center text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              Showing <strong className="text-foreground">{connectedNodes.length}</strong> direct connections
            </span>
            
            <div className="flex gap-4 text-[10px] uppercase font-bold font-semibold">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500" /> Service</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Doctor</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-500" /> Insurance</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
