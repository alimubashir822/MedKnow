"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Stethoscope, Sparkles, X, Terminal, ArrowRight } from "lucide-react";

interface SearchItem {
  title: string;
  category: "Pages" | "Doctors" | "Treatments" | "Quick Actions";
  href?: string;
  action?: () => void;
  desc: string;
}

export default function CommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const items: SearchItem[] = [
    // Pages
    { title: "Analytics Dashboard", category: "Pages", href: "/analytics", desc: "View queries and clinic metrics" },
    { title: "AI Clinic Digital Twin", category: "Pages", href: "/twin", desc: "Ask operations twin clinical diagnostics" },
    { title: "AI Knowledge Graph", category: "Pages", href: "/graph", desc: "View connected services and insurances map" },
    { title: "AI Knowledge Studio", category: "Pages", href: "/studio", desc: "Upload and view index source guides" },
    { title: "Split-Screen Doc Viewer", category: "Pages", href: "/studio/viewer", desc: "Interactive PDF viewer and chat split pane" },
    { title: "SOP & Content Factory", category: "Pages", href: "/factory", desc: "Generate checklists, staff onboarding quizzes" },
    { title: "Staff Training Simulator", category: "Pages", href: "/simulator", desc: "Practice patient support roleplay" },
    { title: "Quality & Competitor Intel", category: "Pages", href: "/quality", desc: "Audit links, duplicates, check competitors" },
    { title: "Staff AI Assistant", category: "Pages", href: "/staff-chat", desc: "Internal employee SOP chat assistant" },
    { title: "Knowledge Marketplace", category: "Pages", href: "/marketplace", desc: "Buy orthodontic and policy templates" },
    
    // Doctors
    { title: "Dr. Sarah Jenkins Profile", category: "Doctors", href: "/doctors", desc: "Harvard graduate, advanced implantology specialist" },
    { title: "Dr. Marcus Chen Profile", category: "Doctors", href: "/doctors", desc: "UCSF Endodontics, micro-root canal specialist" },
    { title: "Dr. Eliza Gonzalez Profile", category: "Doctors", href: "/doctors", desc: "Boston children residency, pediatrics dentist" },

    // Treatments
    { title: "Dental Implants Treatment Guidelines", category: "Treatments", href: "/services", desc: "Osseointegration, pricing, Aetna coverage details" },
    { title: "Root Canal Therapy Protocols", category: "Treatments", href: "/services", desc: "Molar treatment specifications, MetLife notes" },

    // Actions
    { title: "Clear Database Cache", category: "Quick Actions", action: () => { window.location.reload(); }, desc: "Reload workspace instance cache" }
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.desc.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  const handleSelect = (item: SearchItem) => {
    setIsOpen(false);
    setSearch("");
    if (item.href) {
      router.push(item.href);
    } else if (item.action) {
      item.action();
    }
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex]);
      }
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-border bg-muted/30 hover:bg-muted/65 text-muted-foreground hover:text-foreground text-xs rounded-xl font-medium transition-all"
        title="Open command menu"
      >
        <Search className="w-3.5 h-3.5" />
        <span>Search Brain...</span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-card px-1.5 font-mono text-[9px] font-bold">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4 bg-background/40 dark:bg-background/60 backdrop-blur-xs select-none">
      
      {/* Backdrop closer */}
      <div className="absolute inset-0 bg-transparent" onClick={() => setIsOpen(false)} />

      {/* Main Palette Modal */}
      <div 
        ref={containerRef}
        onKeyDown={handleListKeyDown}
        className="w-full max-w-xl bg-card border border-border shadow-2xl rounded-2xl overflow-hidden relative z-10 flex flex-col max-h-[450px] animate-in slide-in-from-top-4 duration-150"
      >
        {/* Search header */}
        <div className="p-4 border-b border-border flex items-center gap-3">
          <Search className="w-4 h-4 text-primary shrink-0" />
          <input
            autoFocus
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type pages, doctors, or treatment guidelines..."
            className="flex-1 bg-transparent text-xs text-foreground focus:outline-none focus:ring-0 placeholder:text-muted-foreground"
          />
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground font-semibold">
              No matching clinical indexes found.
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs transition-all ${
                    selectedIndex === idx 
                      ? "bg-primary/5 text-primary border-l-2 border-primary pl-2.5 font-bold" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/40 font-semibold"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="text-foreground block">{item.title}</span>
                    <span className="text-[10px] text-muted-foreground block font-medium leading-tight">
                      {item.desc}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[8px] bg-muted/65 border px-1.5 py-0.5 rounded font-extrabold uppercase text-muted-foreground tracking-wider">
                      {item.category}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 text-primary opacity-0 transition-opacity ${selectedIndex === idx ? "opacity-100" : ""}`} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-muted/20 border-t border-border flex items-center justify-between text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
          <div className="flex gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <div className="flex items-center gap-1 font-mono lowercase">
            <Terminal className="w-3 h-3 text-primary" />
            <span>ctrl+k to open anywhere</span>
          </div>
        </div>

      </div>

    </div>
  );
}
