import { db } from "@/lib/db";
import AdminClient from "./AdminClient";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const org = db.getOrganization();
  const logs = db.getAuditLogs();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Admin & Security Console</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Adjust clinic tenant parameters, custom welcome headers, primary colors, and review compliance audit logs.
        </p>
      </div>

      <AdminClient org={org} auditLogs={logs} />
    </div>
  );
}
