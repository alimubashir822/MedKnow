import { getSessionUser, getSessionOrg } from "@/lib/session";
import { db } from "@/lib/db";
import DashboardShellClient from "@/components/DashboardShellClient";
import CommandPalette from "@/components/CommandPalette";
import { 
  BarChart, Brain, Activity, CheckSquare, Layers, 
  Stethoscope, PhoneCall, Settings, Cpu, GitFork, FileEdit, 
  GraduationCap, ShieldAlert
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getSessionUser();
  const org = await getSessionOrg();
  const allUsers = db.getUsers();

  const menuItems = [
    {
      label: "Analytics Dashboard",
      href: "/analytics",
      icon: <BarChart className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "AI Clinic Digital Twin",
      href: "/twin",
      icon: <Cpu className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "AI Knowledge Graph",
      href: "/graph",
      icon: <GitFork className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "AI Knowledge Studio",
      href: "/studio",
      icon: <Brain className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "AI Training Center",
      href: "/training",
      icon: <Activity className="w-5 h-5" />,
      roles: ["ADMIN", "MEDICAL_DIRECTOR"],
    },
    {
      label: "Medical Approvals",
      href: "/approvals",
      icon: <CheckSquare className="w-5 h-5" />,
      roles: ["ADMIN", "MEDICAL_DIRECTOR"],
      badge: db.getKnowledgeArticles().filter(a => a.status === 'AWAITING_APPROVAL').length,
    },
    {
      label: "Service Management",
      href: "/services",
      icon: <Layers className="w-5 h-5" />,
      roles: ["ADMIN", "MEDICAL_DIRECTOR"],
    },
    {
      label: "Doctor Profiles",
      href: "/doctors",
      icon: <Stethoscope className="w-5 h-5" />,
      roles: ["ADMIN", "MEDICAL_DIRECTOR"],
    },
    {
      label: "SOP & Content Factory",
      href: "/factory",
      icon: <FileEdit className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "Staff Training Simulator",
      href: "/simulator",
      icon: <GraduationCap className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "Quality & Competitor Intel",
      href: "/quality",
      icon: <ShieldAlert className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "Staff AI Utilities",
      href: "/staff",
      icon: <PhoneCall className="w-5 h-5" />,
      roles: ["ADMIN", "STAFF", "MEDICAL_DIRECTOR"],
    },
    {
      label: "Admin Settings",
      href: "/admin",
      icon: <Settings className="w-5 h-5" />,
      roles: ["ADMIN"],
    },
  ];

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(currentUser.role));

  return (
    <DashboardShellClient
      visibleMenuItems={visibleMenuItems}
      currentUser={currentUser}
      org={org}
      allUsers={allUsers}
      commandPalette={<CommandPalette />}
    >
      {children}
    </DashboardShellClient>
  );
}
