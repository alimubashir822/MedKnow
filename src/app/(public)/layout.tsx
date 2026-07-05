import Link from "next/link";
import { db } from "@/lib/db";
import PublicHeaderClient from "@/components/PublicHeaderClient";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const org = db.getOrganization();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Banner for Compliance */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-1.5 px-4 font-medium flex items-center justify-center gap-1.5 shadow-sm">
        <span>🛡️ HIPAA-Compliant & SOC2-Certified AI Knowledge Systems.</span>
        <Link href="/security" className="underline font-semibold hover:opacity-90">
          Learn about healthcare security →
        </Link>
      </div>

      {/* Main Header */}
      <PublicHeaderClient orgName={org.name} />

      {/* Pages Workspace */}
      <main className="flex-1 flex flex-col bg-background/50">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card py-12 text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span>🩺</span>
              <span>MedKnow AI</span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              The AI Knowledge Platform for Modern Healthcare. Build trusted patient assistants from your doctors, services, and policies in minutes.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-xs uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/features" className="hover:text-foreground">AI Knowledge Studio</Link></li>
              <li><Link href="/features" className="hover:text-foreground">AI Procedure Explainer</Link></li>
              <li><Link href="/chat" className="hover:text-foreground">Web Chat Widget</Link></li>
              <li><Link href="/security" className="hover:text-foreground">HIPAA & Security</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-xs uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/solutions" className="hover:text-foreground">Dental Practices</Link></li>
              <li><Link href="/solutions" className="hover:text-foreground">Hospitals & Clinics</Link></li>
              <li><Link href="/solutions" className="hover:text-foreground">Specialty Groups</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-xs uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/resources" className="hover:text-foreground">Medical Blog</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact & Demo</Link></li>
              <li><Link href="/pricing" className="hover:text-foreground">Plans & Pricing</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/20 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <div className="flex flex-col gap-1">
            <p>© {new Date().getFullYear()} MedKnow AI Inc. All rights reserved.</p>
            <p className="text-[10px] text-muted-foreground/75 font-semibold">
              Healthcare system by{" "}
              <a 
                href="https://www.medclinicx.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="underline hover:text-primary transition-colors"
              >
                Med Clinic X
              </a>
            </p>
          </div>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">HIPAA Disclosure</span>
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span className="hover:underline cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
