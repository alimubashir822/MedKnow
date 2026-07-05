"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LayoutDashboard, MessageSquareCode } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

interface PublicHeaderClientProps {
  orgName: string;
}

export default function PublicHeaderClient({ orgName }: PublicHeaderClientProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo and Nav links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground select-none">
            <span className="text-primary text-2xl">🩺</span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-extrabold">
              {orgName.split(" ")[0]}
            </span>
            <span className="font-light text-muted-foreground text-xs uppercase tracking-widest hidden xs:inline border-l border-border pl-2">
              AI
            </span>
          </Link>

          {/* Desktop Nav menu */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-muted-foreground">
            <Link href="/solutions" className="hover:text-foreground transition-colors">
              Solutions
            </Link>
            <Link href="/features" className="hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="/security" className="hover:text-foreground transition-colors">
              Security
            </Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="/resources" className="hover:text-foreground transition-colors">
              Resources
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Book Demo
            </Link>
          </nav>
        </div>

        {/* Right side: desktop actions + mobile menu toggle */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          <Link
            href="/chat"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 text-xs font-bold transition-all"
          >
            <MessageSquareCode className="w-3.5 h-3.5" />
            Test Chat Widget
          </Link>

          <Link
            href="/studio"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-foreground text-background hover:opacity-90 text-xs font-bold transition-all shadow-sm"
          >
            <LayoutDashboard className="w-4 h-4" />
            Launch Studio
          </Link>

          {/* Hamburger toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground transition-all"
            title="Toggle Menu"
          >
            {isOpen ? <X className="w-4 h-4 text-rose-500" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu overlay */}
      {isOpen && (
        <div className="md:hidden border-t border-border/40 bg-card p-4 space-y-4 animate-in slide-in-from-top-3 duration-150 select-none">
          <nav className="flex flex-col gap-3.5 text-xs font-semibold text-muted-foreground">
            <Link href="/solutions" onClick={() => setIsOpen(false)} className="hover:text-foreground p-1 transition-colors">
              Solutions
            </Link>
            <Link href="/features" onClick={() => setIsOpen(false)} className="hover:text-foreground p-1 transition-colors">
              Features
            </Link>
            <Link href="/security" onClick={() => setIsOpen(false)} className="hover:text-foreground p-1 transition-colors">
              Security
            </Link>
            <Link href="/pricing" onClick={() => setIsOpen(false)} className="hover:text-foreground p-1 transition-colors">
              Pricing
            </Link>
            <Link href="/resources" onClick={() => setIsOpen(false)} className="hover:text-foreground p-1 transition-colors">
              Resources
            </Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="hover:text-foreground p-1 transition-colors">
              Book Demo
            </Link>
            <hr className="border-border/40" />
            
            <div className="flex flex-col gap-2 pt-1.5">
              <Link
                href="/chat"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full p-2.5 rounded-xl border border-primary/20 bg-primary/5 text-primary text-xs font-bold"
              >
                <MessageSquareCode className="w-3.5 h-3.5" />
                Test Chat Widget
              </Link>
              <Link
                href="/studio"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full p-2.5 rounded-xl bg-foreground text-background text-xs font-bold shadow-xs"
              >
                <LayoutDashboard className="w-4 h-4" />
                Launch Studio
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
