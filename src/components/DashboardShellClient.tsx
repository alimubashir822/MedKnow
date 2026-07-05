"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ArrowLeft, LogOut, Menu, X 
} from "lucide-react";
import SessionToggle from "@/components/SessionToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { User } from "@/lib/initialData";

interface MenuItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
}

interface DashboardShellClientProps {
  visibleMenuItems: MenuItem[];
  currentUser: User;
  org: { name: string };
  allUsers: User[];
  commandPalette: React.ReactNode;
  children: React.ReactNode;
}

export default function DashboardShellClient({
  visibleMenuItems,
  currentUser,
  org,
  allUsers,
  commandPalette,
  children
}: DashboardShellClientProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderNavItems = (onItemClick?: () => void) => (
    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
      {visibleMenuItems.map((item, idx) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={idx}
            href={item.href}
            onClick={() => {
              if (onItemClick) onItemClick();
            }}
            className={`flex items-center justify-between p-2.5 rounded-xl transition-all duration-150 text-xs font-bold ${
              isActive 
                ? "bg-primary text-primary-foreground shadow-xs scale-[1.01]" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className={`transition-colors ${isActive ? "text-primary-foreground" : "text-muted-foreground/80"}`}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </div>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-extrabold animate-pulse">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#080b13] select-none">
      
      {/* 1. Desktop Sidebar (always visible on lg:flex) */}
      <aside className="hidden lg:flex w-72 flex-col border-r border-border bg-card shrink-0">
        <div className="h-16 flex items-center gap-2 px-6 border-b border-border bg-muted/20">
          <span className="text-primary text-xl">🩺</span>
          <span className="font-extrabold text-foreground tracking-tight text-sm uppercase">MedKnow Studio</span>
        </div>

        {renderNavItems()}

        <div className="p-4 border-t border-border bg-muted/10 space-y-3">
          <div className="text-[10px] leading-relaxed text-muted-foreground bg-muted/40 p-2.5 rounded-xl font-semibold">
            Logged in: <strong className="text-foreground">{currentUser.name}</strong>
          </div>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full p-2.5 rounded-xl border border-border text-[10px] font-bold hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Exit to Marketing
          </Link>
        </div>
      </aside>

      {/* 2. Mobile Drawer Sidebar (sliding overlay triggered on mobile screens) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden animate-in fade-in duration-200">
          {/* Backdrop overlay */}
          <div className="absolute inset-0 bg-background/50 backdrop-blur-xs" onClick={() => setIsMobileOpen(false)} />

          {/* Drawer container */}
          <aside className="relative flex w-72 max-w-[85vw] flex-col bg-card border-r border-border h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            
            {/* Header with closer */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-border bg-muted/20">
              <div className="flex items-center gap-2">
                <span className="text-primary text-xl">🩺</span>
                <span className="font-extrabold text-foreground tracking-tight text-sm uppercase">MedKnow Studio</span>
              </div>
              <button 
                onClick={() => setIsMobileOpen(false)}
                className="p-1 rounded-md hover:bg-muted text-rose-500 hover:text-rose-600 transition-colors"
                title="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {renderNavItems(() => setIsMobileOpen(false))}

            <div className="p-4 border-t border-border bg-muted/10 space-y-3">
              <div className="text-[10px] leading-relaxed text-muted-foreground bg-muted/40 p-2.5 rounded-xl font-semibold">
                Logged in: <strong className="text-foreground">{currentUser.name}</strong>
              </div>
              <Link
                href="/"
                className="flex items-center justify-center gap-2 w-full p-2.5 rounded-xl border border-border text-[10px] font-bold hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Exit to Marketing
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* 3. Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-8 shrink-0">
          
          <div className="flex items-center gap-3">
            {/* Hamburger open button (mobile only) */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
              title="Open Sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="font-bold text-foreground text-sm tracking-tight truncate hidden sm:block">
              🏫 {org.name}
            </div>
          </div>

          {/* Global Search Command Menu */}
          <div className="flex-1 max-w-xs mx-4 hidden md:block">
            {commandPalette}
          </div>

          <div className="flex items-center gap-3">
            <SessionToggle currentUser={currentUser} allUsers={allUsers} />
            <ThemeToggle />
          </div>
        </header>

        {/* Dash Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>

      </div>

    </div>
  );
}
