import { db } from "@/lib/db";
import StudioClient from "./StudioClient";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  const docs = db.getDocuments();
  const faqs = db.getFAQs();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground tracking-tight">AI Knowledge Studio</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review, upload, and organize the clinical documents, FAQs, and web URLs that train your AI model.
        </p>
      </div>

      <StudioClient initialDocs={docs} initialFaqs={faqs} />
    </div>
  );
}
