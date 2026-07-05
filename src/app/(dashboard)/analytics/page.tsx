import { db } from "@/lib/db";
import AnalyticsClient from "./AnalyticsClient";

export const dynamic = "force-dynamic";

export default function AnalyticsPage() {
  const analyticsLogs = db.getAnalyticsLogs();
  
  // Extract custom queries that were unanswered (knowledge gaps)
  // Let's filter logs by eventType === 'UNANSWERED_QUESTION'
  const gaps = analyticsLogs
    .filter(log => log.eventType === 'UNANSWERED_QUESTION')
    .map(log => {
      try {
        const data = JSON.parse(log.eventData);
        return {
          id: log.id,
          question: data.question,
          createdAt: log.createdAt
        };
      } catch (e) {
        return {
          id: log.id,
          question: "Unspecified patient query",
          createdAt: log.createdAt
        };
      }
    });

  // Extract total question count
  const totalQuestions = analyticsLogs.filter(log => log.eventType === 'QUESTION_ASKED').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Analytics & Insights</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review patient communication volume, model confidence scoring ratios, and address uncovered clinical knowledge gaps.
        </p>
      </div>

      <AnalyticsClient 
        initialGaps={gaps} 
        totalQuestionsCount={totalQuestions || 24} 
      />
    </div>
  );
}
