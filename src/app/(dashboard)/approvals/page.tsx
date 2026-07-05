import { getSessionUser } from "@/lib/session";
import { db } from "@/lib/db";
import ApprovalsClient from "./ApprovalsClient";
import { AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ApprovalsPage() {
  const currentUser = await getSessionUser();
  const articles = db.getKnowledgeArticles();
  
  const pendingArticles = articles.filter(a => a.status === 'AWAITING_APPROVAL');
  const publishedArticles = articles.filter(a => a.status === 'PUBLISHED');

  const isDirector = currentUser.role === 'MEDICAL_DIRECTOR' || currentUser.role === 'ADMIN';

  return (
    <div className="space-y-8">
      {/* Page intro */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Medical Approvals Queue</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review, edit, and approve patient-facing articles before training. Clinical verification ensures AI safety.
        </p>
      </div>

      {!isDirector ? (
        <div className="bg-amber-50 border border-amber-200 dark:bg-amber-950/20 dark:border-amber-900/40 p-4 rounded-2xl flex gap-3 text-sm text-amber-700 dark:text-amber-400">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div>
            <span className="font-bold block">Medical Director Signature Required</span>
            Only users with the Medical Director role can approve and publish new clinical documents. Toggle your simulated role in the header to approve items.
          </div>
        </div>
      ) : (
        <ApprovalsClient 
          initialPending={pendingArticles} 
          initialPublished={publishedArticles}
          currentUser={currentUser}
        />
      )}
    </div>
  );
}
