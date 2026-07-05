"use client";

import { useState } from "react";
import { User } from "@/lib/initialData";
import { switchSessionUserAction } from "@/app/actions";
import { UserCheck, Shield, ChevronDown, Check } from "lucide-react";

interface SessionToggleProps {
  currentUser: User;
  allUsers: User[];
}

export default function SessionToggle({ currentUser, allUsers }: SessionToggleProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSwitch = async (email: string) => {
    setIsOpen(false);
    await switchSessionUserAction(email);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "MEDICAL_DIRECTOR":
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20";
      case "ADMIN":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20";
      default:
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20";
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "MEDICAL_DIRECTOR":
        return "Medical Director";
      case "ADMIN":
        return "System Admin";
      default:
        return "Clinic Staff";
    }
  };

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 px-3 rounded-lg hover:bg-muted text-foreground transition-all duration-200 border border-border/50 text-sm font-medium focus:outline-none"
      >
        <Shield className="w-4 h-4 text-primary" />
        <span className="hidden sm:inline text-muted-foreground mr-1">Active Role:</span>
        <span className="font-semibold">{currentUser.name}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${getRoleBadge(currentUser.role)}`}>
          {getRoleLabel(currentUser.role)}
        </span>
        <ChevronDown className="w-4 h-4 text-muted-foreground ml-1" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop click cover */}
          <div className="fixed inset-0" onClick={() => setIsOpen(false)} />
          
          <div className="absolute right-0 mt-2 w-64 rounded-xl border border-border bg-card p-2 shadow-lg ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1 duration-150">
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Simulate Team Role
            </div>
            
            <div className="mt-1 space-y-1">
              {allUsers.map((user) => {
                const isActive = user.email === currentUser.email;
                return (
                  <button
                    key={user.id}
                    onClick={() => handleSwitch(user.email)}
                    className={`w-full flex items-start justify-between p-2 rounded-lg text-left text-sm hover:bg-muted transition-colors duration-150 ${
                      isActive ? "bg-muted/50 font-medium" : ""
                    }`}
                  >
                    <div>
                      <div className="font-medium text-foreground flex items-center gap-1.5">
                        {user.name}
                        {isActive && <Check className="w-3.5 h-3.5 text-primary" />}
                      </div>
                      <div className="text-xs text-muted-foreground">{user.email}</div>
                      <span className={`inline-block text-[9px] px-1.5 py-0.5 rounded font-bold uppercase mt-1 ${getRoleBadge(user.role)}`}>
                        {getRoleLabel(user.role)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
