"use client";

import { useState } from "react";
import { Document, FAQ } from "@/lib/initialData";
import { 
  uploadDocumentAction, deleteDocumentAction, 
  addFAQAction, deleteFAQAction, updateFAQAction 
} from "@/app/actions";
import { 
  FileText, Globe, Plus, Trash2, Search, 
  CheckCircle, HelpCircle, Loader2, Sparkles, Filter 
} from "lucide-react";

interface StudioClientProps {
  initialDocs: Document[];
  initialFaqs: FAQ[];
}

export default function StudioClient({ initialDocs, initialFaqs }: StudioClientProps) {
  const [docs, setDocs] = useState<Document[]>(initialDocs);
  const [faqs, setFaqs] = useState<FAQ[]>(initialFaqs);
  const [activeTab, setActiveTab] = useState<"docs" | "faqs">("docs");
  const [search, setSearch] = useState("");

  // Modal / Drawer state for adding document
  const [showDocModal, setShowDocModal] = useState(false);
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState<"PDF" | "URL" | "DOC">("PDF");
  const [docUrl, setDocUrl] = useState("");
  const [docContent, setDocContent] = useState("");
  const [isDocSubmitting, setIsDocSubmitting] = useState(false);

  // Modal / Drawer state for adding FAQ
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqAnswer, setFaqAnswer] = useState("");
  const [faqCategory, setFaqCategory] = useState("Insurance");
  const [faqTag, setFaqTag] = useState("");
  const [isFaqSubmitting, setIsFaqSubmitting] = useState(false);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Handle adding a document source
  const handleAddDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (docType === 'URL' && !docUrl) return;
    if (docType !== 'URL' && (!docName || !docContent)) return;

    setIsDocSubmitting(true);
    try {
      const payload = {
        name: docType === 'URL' ? docUrl : docName,
        type: docType,
        filePathOrUrl: docType === 'URL' ? docUrl : `/uploads/${docName.toLowerCase().replace(/\s+/g, '-')}`,
        contentText: docType === 'URL' 
          ? `Scraped website content from ${docUrl}. Under category 'Clinic Website'. Preloaded data matches standard dental hours, clinic history established in 2018, and provider specialities.`
          : docContent
      };

      await uploadDocumentAction(payload);
      // Fast page re-render simulation via page reload
      window.location.reload();
    } catch (err) {
      console.error(err);
    } finally {
      setIsDocSubmitting(false);
      setShowDocModal(false);
      // Reset
      setDocName("");
      setDocUrl("");
      setDocContent("");
    }
  };

  // Handle deleting a document
  const handleDeleteDoc = async (id: string) => {
    if (!confirm("Are you sure you want to delete this knowledge source? The AI will forget this content instantly.")) return;
    try {
      await deleteDocumentAction(id);
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle adding an FAQ
  const handleAddFAQ = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion || !faqAnswer) return;

    setIsFaqSubmitting(true);
    try {
      await addFAQAction({
        question: faqQuestion,
        answer: faqAnswer,
        category: faqCategory,
        tag: faqTag || undefined,
        approved: true, // Auto approve for testing
        approvedBy: "System Administrator"
      });
      window.location.reload();
    } catch (err) {
      console.error(err);
    } finally {
      setIsFaqSubmitting(false);
      setShowFaqModal(false);
      setFaqQuestion("");
      setFaqAnswer("");
      setFaqTag("");
    }
  };

  // Handle deleting an FAQ
  const handleDeleteFAQ = async (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await deleteFAQAction(id);
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  // Filter content
  const filteredDocs = docs.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.contentText.toLowerCase().includes(search.toLowerCase())
  );

  const filteredFaqs = faqs.filter(f => {
    const matchesSearch = f.question.toLowerCase().includes(search.toLowerCase()) || 
                          f.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === "All" || f.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categories = ["All", "Insurance", "Policies", "Patient Guides", "Doctors", "Pricing"];

  return (
    <div className="space-y-6">
      
      {/* Search & Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        
        {/* Toggle tabs */}
        <div className="flex border border-border rounded-xl p-1 bg-card">
          <button
            onClick={() => setActiveTab("docs")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "docs"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Document Sources ({docs.length})
          </button>
          <button
            onClick={() => setActiveTab("faqs")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "faqs"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ Catalog ({faqs.length})
          </button>
        </div>

        {/* Search */}
        <div className="flex w-full sm:w-auto items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search knowledge..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <button
            onClick={() => activeTab === "docs" ? setShowDocModal(true) : setShowFaqModal(true)}
            className="flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-xl hover:opacity-95 shadow-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {activeTab === "docs" ? "Add Source" : "Add FAQ"}
          </button>
        </div>
      </div>

      {/* Primary Panels */}
      {activeTab === "docs" ? (
        
        /* 1. DOCUMENTS LIST */
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-xs font-bold text-muted-foreground">
                  <th className="p-4">Name / Source</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Training Status</th>
                  <th className="p-4">Date Uploaded</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs font-medium text-foreground">
                {filteredDocs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center p-8 text-muted-foreground">
                      No documents found matching "{search}"
                    </td>
                  </tr>
                ) : (
                  filteredDocs.map((doc) => (
                    <tr key={doc.id} className="hover:bg-muted/10 transition-colors">
                      <td className="p-4 max-w-sm">
                        <div className="font-semibold truncate">{doc.name}</div>
                        <div className="text-[10px] text-muted-foreground truncate">{doc.filePathOrUrl}</div>
                      </td>
                      <td className="p-4">
                        <span className="bg-muted px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[9px] border">
                          {doc.type}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold uppercase px-2 py-0.5 rounded-full text-[9px] border border-emerald-500/20 inline-flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          {doc.status}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {new Date(doc.createdAt).toLocaleDateString([], { month: 'short', day: '2-digit', year: 'numeric' })}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDeleteDoc(doc.id)}
                          className="p-1.5 rounded-lg border border-border text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/20 transition-all"
                          title="Delete source"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        
        /* 2. FAQ CATALOG */
        <div className="space-y-4">
          {/* Category Pill Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFaqs.length === 0 ? (
              <div className="col-span-2 text-center bg-card border p-8 rounded-2xl text-xs text-muted-foreground">
                No FAQs found.
              </div>
            ) : (
              filteredFaqs.map((faq) => (
                <div key={faq.id} className="bg-card border border-border p-5 rounded-2xl shadow-xs relative flex flex-col justify-between hover:shadow-sm transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-primary/5 text-primary text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-primary/20 uppercase tracking-wider">
                        {faq.category}
                      </span>
                      
                      <div className="flex items-center gap-1.5">
                        {faq.tag && (
                          <span className="text-[9px] text-muted-foreground font-bold italic">
                            #{faq.tag}
                          </span>
                        )}
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-500 font-extrabold px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase">
                          Approved
                        </span>
                      </div>
                    </div>
                    
                    <h4 className="font-extrabold text-sm text-foreground">
                      Q: {faq.question}
                    </h4>
                    
                    <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                      A: {faq.answer}
                    </p>
                  </div>

                  <div className="border-t border-border/40 mt-4 pt-3 flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>Approved by {faq.approvedBy || "Administrator"}</span>
                    <button
                      onClick={() => handleDeleteFAQ(faq.id)}
                      className="p-1 text-rose-500 hover:bg-rose-500/10 rounded transition-colors"
                      title="Delete FAQ"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* MODAL 1: ADD DOCUMENT SOURCE */}
      {showDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setShowDocModal(false)} />
          
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 relative shadow-2xl animate-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold mb-4">Add Knowledge Source</h3>
            
            <form onSubmit={handleAddDoc} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Source Type</label>
                <div className="flex gap-2 bg-muted p-1 rounded-xl">
                  {["PDF", "URL", "DOC"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDocType(type as any)}
                      className={`flex-1 p-2 rounded-lg text-xs font-bold transition-all ${
                        docType === type
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {type === "URL" ? "Website Link" : type}
                    </button>
                  ))}
                </div>
              </div>

              {docType === "URL" ? (
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Crawl URL</label>
                  <input
                    type="url"
                    value={docUrl}
                    onChange={(e) => setDocUrl(e.target.value)}
                    placeholder="https://yourclinic.com/about-us"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <span className="text-[9px] text-muted-foreground block mt-1">
                    MedKnow crawler will crawl this URL and parse the HTML to build embeddings.
                  </span>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Document Name</label>
                    <input
                      type="text"
                      value={docName}
                      onChange={(e) => setDocName(e.target.value)}
                      placeholder="e.g. Dental Implant Surgical Guide.pdf"
                      className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Document Content Shard</label>
                    <textarea
                      value={docContent}
                      onChange={(e) => setDocContent(e.target.value)}
                      placeholder="Paste the text content of your document brochure here..."
                      rows={6}
                      className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </>
              )}

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowDocModal(false)}
                  className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isDocSubmitting}
                  className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 flex items-center gap-1.5"
                >
                  {isDocSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Indexing...
                    </>
                  ) : (
                    "Index Source"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD FAQ */}
      {showFaqModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setShowFaqModal(false)} />
          
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 relative shadow-2xl animate-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold mb-4">Add FAQ Item</h3>
            
            <form onSubmit={handleAddFAQ} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Question</label>
                <input
                  type="text"
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  placeholder="e.g. Do you accept Delta Dental?"
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Answer</label>
                <textarea
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  placeholder="Provide the approved answer text..."
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Category</label>
                  <select
                    value={faqCategory}
                    onChange={(e) => setFaqCategory(e.target.value)}
                    className="w-full p-2.5 border border-border rounded-xl bg-card text-xs"
                  >
                    <option value="Insurance">Insurance</option>
                    <option value="Policies">Policies</option>
                    <option value="Patient Guides">Patient Guides</option>
                    <option value="Doctors">Doctors</option>
                    <option value="Pricing">Pricing</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Tag (Optional)</label>
                  <input
                    type="text"
                    value={faqTag}
                    onChange={(e) => setFaqTag(e.target.value)}
                    placeholder="e.g. hours"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowFaqModal(false)}
                  className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isFaqSubmitting}
                  className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95"
                >
                  {isFaqSubmitting ? "Saving..." : "Save FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
