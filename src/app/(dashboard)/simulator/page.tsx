import { db } from "@/lib/db";
import SimulatorClient from "./SimulatorClient";

export const dynamic = "force-dynamic";

export default function SimulatorPage() {
  const simulationLogs = db.getSimulations();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">AI Staff Simulation Arena</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Simulate conversations with patient training personas. Practice reassurance, facts delivery, and compliance checks.
        </p>
      </div>

      <SimulatorClient initialLogs={simulationLogs} />
    </div>
  );
}
