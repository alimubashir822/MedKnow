import { db } from "@/lib/db";
import PatientChatClient from "@/components/chat/PatientChatClient";

export const dynamic = "force-dynamic";

export default function PatientChatPage() {
  const conversations = db.getConversations();
  const org = db.getOrganization();

  return (
    <div className="flex-1 flex flex-col min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950/40">
      <PatientChatClient 
        initialConversations={conversations} 
        org={org} 
      />
    </div>
  );
}
