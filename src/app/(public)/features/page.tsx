import { 
  Upload, Sparkles, Languages, CheckSquare, ShieldCheck, 
  BarChart, History, Users 
} from "lucide-react";

export default function FeaturesPage() {
  const items = [
    {
      icon: <Upload className="w-5 h-5" />,
      title: "AI Knowledge Studio",
      desc: "Drag-and-drop PDFs, clinic guidelines, pricing tables, and site URLs. AI formats and segments files immediately into vector shards."
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "AI Procedure Explainer",
      desc: "Auto-extracts preparation guidelines, recovery schedules, risks, and post-op care. Answers procedure questions with your clinic-approved guidelines."
    },
    {
      icon: <CheckSquare className="w-5 h-5" />,
      title: "Medical Director Approval Queue",
      desc: "Maintain clinical safety. Draft responses, update FAQs, and require director sign-off before training content is activated."
    },
    {
      icon: <Languages className="w-5 h-5" />,
      title: "Multi-Language AI support",
      desc: "Answer patient questions accurately in English, Spanish, Mandarin, French, and Arabic. Expand community medical access."
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Confidence Gauges & Routing",
      desc: "Calculates a response confidence rating. If the query falls below the threshold, it flags for receptionist staff review and displays escalation notice."
    },
    {
      icon: <BarChart className="w-5 h-5" />,
      title: "Analytics & Knowledge Gaps log",
      desc: "Log top queries, search volumes, and unanswered queries. Highlight exact information gaps so you can expand your documentation."
    },
    {
      icon: <History className="w-5 h-5" />,
      title: "Version History tracking",
      desc: "Keep records for legal audits. Track every revision of your medical documentation, showing what was modified, when, and by which administrator."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Staff call prep utility",
      desc: "Empower front desk receptionists taking phone calls. Type bullet points and get cited responses instantly, reducing holding times."
    }
  ];

  return (
    <div className="w-full min-h-screen py-16 md:py-24 max-w-7xl mx-auto px-4 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-primary text-xs font-bold uppercase tracking-widest bg-primary/5 p-2 rounded-full border border-primary/10">
          Core Capabilities
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Designed for clinical accuracy. Managed by medical staff.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
          Say goodbye to standard AI model hallucination. Our platform guarantees every answer points directly to your clinic's documents.
        </p>
      </div>

      {/* Grid of features */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8">
        {items.map((item, idx) => (
          <div key={idx} className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-xs hover:shadow-sm transition-all">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
              {item.icon}
            </div>
            <h3 className="font-bold text-base text-foreground">{item.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
