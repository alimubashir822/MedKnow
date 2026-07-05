import { db } from "@/lib/db";
import ServicesClient from "./ServicesClient";

export const dynamic = "force-dynamic";

export default function ServicesPage() {
  const services = db.getServices();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Service Directory</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Add, edit, and organize the clinical services, cost scopes, recovery expectations, and insurance parameters your clinic provides.
        </p>
      </div>

      <ServicesClient initialServices={services} />
    </div>
  );
}
