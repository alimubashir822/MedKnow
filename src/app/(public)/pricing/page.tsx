import Link from "next/link";
import { Check } from "lucide-react";

export default function PricingPage() {
  const tiers = [
    {
      name: "Starter Clinic",
      price: "$149",
      description: "Perfect for single-doctor local practices or private therapists.",
      features: [
        "1 Doctor Profile",
        "Up to 50 active FAQs",
        "10 PDF / URL uploads",
        "Standard Web Chat widget",
        "Email support",
        "Anonymized analytics (30 days)"
      ],
      cta: "Start Starter Plan",
      featured: false
    },
    {
      name: "Professional Practice",
      price: "$349",
      description: "Best for growing clinics and dental groups with multiple doctors.",
      features: [
        "Up to 10 Doctor Profiles",
        "Unlimited FAQs & procedures",
        "100 PDF / URL uploads",
        "Web widget + SMS Integration",
        "Medical Director Approval queue",
        "Priority 24/7 Support",
        "Full Analytics (90 days)",
        "HIPAA compliance BAA"
      ],
      cta: "Start Professional Plan",
      featured: true
    },
    {
      name: "Enterprise Hospital",
      price: "Custom",
      description: "Designed for hospital systems and national healthcare networks.",
      features: [
        "Unlimited Doctor Profiles",
        "Unlimited uploads & databases",
        "All channels (Web, WhatsApp, voice)",
        "API access & EHR Sync integrations",
        "Custom branding & colors picker",
        "Audit logs & Role Permission settings",
        "Dedicated compliance advisor"
      ],
      cta: "Contact Sales",
      featured: false
    }
  ];

  return (
    <div className="w-full min-h-screen py-16 md:py-24 max-w-7xl mx-auto px-4 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-primary text-xs font-bold uppercase tracking-widest bg-primary/5 p-2 rounded-full border border-primary/10">
          Transparent Pricing
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Flexible Plans for Practices of All Sizes
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
          Start for free, train your AI on 5 documents, and upgrade as your patient conversation volume grows.
        </p>
      </div>

      {/* Grid of Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        {tiers.map((tier, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border p-8 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all ${
              tier.featured 
                ? "bg-card border-primary/45 ring-2 ring-primary/10" 
                : "bg-card border-border"
            }`}
          >
            {tier.featured && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Most Popular Plan
              </span>
            )}
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
                <p className="text-xs text-muted-foreground mt-2 min-h-[32px]">{tier.description}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">{tier.price}</span>
                {tier.price !== "Custom" && <span className="text-xs text-muted-foreground font-bold">/ month</span>}
              </div>

              <hr className="border-border" />

              <ul className="space-y-3.5 text-xs text-foreground font-medium">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <Link
                href="/studio"
                className={`w-full block text-center p-3 rounded-xl text-sm font-semibold transition-colors duration-150 ${
                  tier.featured
                    ? "bg-primary text-primary-foreground hover:opacity-95"
                    : "bg-muted text-foreground hover:bg-border"
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
