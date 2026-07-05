"use client";

import { useState } from "react";
import { KnowledgeArticle, User } from "@/lib/initialData";
import { updateArticleAction } from "@/app/actions";
import { Check, X, FileText, UserCheck, Calendar, BookOpen } from "lucide-react";

interface ApprovalsClientProps {
  initialPending: KnowledgeArticle[];
  initialPublished: KnowledgeArticle[];
  currentUser: User;
}

export default function ApprovalsClient({ 
  initialPending, 
  initialPublished,
  currentUser 
}: ApprovalsClientProps) {
  const [pending, setPending] = useState<KnowledgeArticle[]>(initialPending);
  const [published, setPublished] = useState<KnowledgeArticle[]>(initialPublished);
  const [activeTab, setActiveTab] = useState<"pending" | "published">("pending");

  const handleApprove = async (id: string) => {
    try {
      await updateArticleAction(id, {
        status: "PUBLISHED",
        approvedBy: currentUser.name
      });
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id: string) => {
    try {
      await updateArticleAction(id, {
        status: "DRAFT"
      });
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Tabs */}
      <div className="flex border border-border rounded-xl p-1 bg-card w-fit">
        <button
          onClick={() => setActiveTab("pending")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "pending"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Awaiting Approval ({pending.length})
        </button>
        <button
          onClick={() => setActiveTab("published")}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === "published"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Active Approved Articles ({published.length})
        </button>
      </div>

      {activeTab === "pending" ? (
        /* Pending approval queue */
        <div className="space-y-4">
          {pending.length === 0 ? (
            <div className="bg-card border border-border p-12 text-center rounded-2xl text-xs text-muted-foreground">
              ✅ Clear! No articles are currently awaiting medical review.
            </div>
          ) : (
            pending.map((art) => (
              <div key={art.id} className="bg-card border border-border rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between gap-6 hover:shadow-sm transition-all">
                <div className="space-y-4 flex-1">
                  
                  <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted-foreground font-semibold">
                    <span className="flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-primary" />
                      Author: {art.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {new Date(art.createdAt).toLocaleDateString([], { month: 'short', day: '2-digit', year: 'numeric' })}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-foreground">{art.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium bg-muted/20 p-4 rounded-xl border border-dashed border-border">
                    {art.content}
                  </p>
                </div>

                <div className="flex md:flex-col gap-2.5 justify-end md:justify-center shrink-0">
                  <button
                    onClick={() => handleApprove(art.id)}
                    className="p-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1 shadow-sm transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Approve & Publish
                  </button>
                  <button
                    onClick={() => handleReject(art.id)}
                    className="p-2.5 px-4 border border-border hover:bg-muted text-foreground rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <X className="w-4 h-4 text-rose-500" />
                    Reject to Drafts
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
      ) : (
        /* Published list */
        <div className="space-y-4">
          {published.length === 0 ? (
            <div className="bg-card border border-border p-12 text-center rounded-2xl text-xs text-muted-foreground">
              No active approved articles.
            </div>
          ) : (
            published.map((art) => (
              <div key={art.id} className="bg-card border border-border rounded-2xl p-6 shadow-xs relative space-y-4 hover:shadow-sm transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-semibold">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      Approved by {art.approvedBy || "Medical Director"}
                    </span>
                    <span>•</span>
                    <span>{new Date(art.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <button
                    onClick={() => handleReject(art.id)}
                    className="text-[10px] font-bold text-rose-500 hover:underline"
                  >
                    Revoke Approval
                  </button>
                </div>

                <h3 className="text-base font-extrabold text-foreground">{art.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{art.content}</p>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
