import Link from "next/link";
import { BookOpen, FileText, Video, Newspaper } from "lucide-react";

export default function ResourcesPage() {
  const items = [
    {
      category: "Patient Guides",
      title: "What to expect during a Dental Implant surgery",
      desc: "An in-depth explanation of the implant timeline, osseointegration, bone grafts, and post-surgical cleaning.",
      link: "/chat",
      icon: <BookOpen className="w-5 h-5 text-primary" />
    },
    {
      category: "Pre-Op Prep",
      title: "Preparation rules for IV Conscious Sedation",
      desc: "Fasting times, driving requirements, and medication schedules before undergoing medical anesthesia.",
      link: "/chat",
      icon: <FileText className="w-5 h-5 text-teal-600 dark:text-teal-400" />
    },
    {
      category: "FAQ Catalog",
      title: "Accepted Insurances, copays, and claims filing",
      desc: "How we parse PPO, HMO, and Medicaid benefits, copay collections on day of service, and direct billing.",
      link: "/chat",
      icon: <Newspaper className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    }
  ];

  return (
    <div className="w-full min-h-screen py-16 md:py-24 max-w-5xl mx-auto px-4 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-primary text-xs font-bold uppercase tracking-widest bg-primary/5 p-2 rounded-full border border-primary/10">
          Knowledge Base & Guides
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Patient Education Resources
        </h1>
        <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
          Read clinic guides, surgical recovery parameters, and browse patient checklists pre-compiled for testing.
        </p>
      </div>

      {/* Grid of articles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        {items.map((item, idx) => (
          <div key={idx} className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] bg-muted text-muted-foreground font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider">
                  {item.category}
                </span>
                {item.icon}
              </div>
              <h3 className="font-bold text-base text-foreground leading-snug">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
            
            <div className="pt-4">
              <Link
                href={item.link}
                className="text-xs text-primary font-bold hover:underline flex items-center gap-1.5"
              >
                Ask Assistant About This →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Video block */}
      <div className="bg-muted/30 p-8 rounded-2xl border border-border flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Video className="w-5 h-5 text-primary" />
            Watch: How to configure MedKnow in under 10 minutes
          </h3>
          <p className="text-xs text-muted-foreground">
            A comprehensive video walkthrough detailing how to crawl website URLs, parse insurance policies, and launch your chat widget.
          </p>
        </div>
        <Link
          href="/studio"
          className="px-5 py-2.5 bg-foreground text-background font-bold text-xs rounded-xl hover:opacity-90 transition-opacity"
        >
          Watch Demo
        </Link>
      </div>

    </div>
  );
}
