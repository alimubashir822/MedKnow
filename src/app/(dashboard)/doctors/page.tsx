import { db } from "@/lib/db";
import DoctorsClient from "./DoctorsClient";

export const dynamic = "force-dynamic";

export default function DoctorsPage() {
  const doctors = db.getDoctors();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Doctor Profiles</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Configure clinic doctor directories, educational backgrounds, languages, accepted insurances, and scheduling availability.
        </p>
      </div>

      <DoctorsClient initialDoctors={doctors} />
    </div>
  );
}
