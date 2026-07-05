"use client";

import { useState } from "react";
import { Service } from "@/lib/initialData";
import { addServiceAction, updateServiceAction, deleteServiceAction } from "@/app/actions";
import { 
  Layers, Plus, Trash2, Edit, X, DollarSign, 
  HeartHandshake, Clock, FileText, Check 
} from "lucide-react";

interface ServicesClientProps {
  initialServices: Service[];
}

export default function ServicesClient({ initialServices }: ServicesClientProps) {
  const [services, setServices] = useState<Service[]>(initialServices);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [benefits, setBenefits] = useState("");
  const [recoveryInfo, setRecoveryInfo] = useState("");
  const [costRange, setCostRange] = useState("");
  const [insuranceNotes, setInsuranceNotes] = useState("");

  const handleOpenAdd = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setBenefits("");
    setRecoveryInfo("");
    setCostRange("");
    setInsuranceNotes("");
    setShowModal(true);
  };

  const handleOpenEdit = (srv: Service) => {
    setEditingId(srv.id);
    setName(srv.name);
    setDescription(srv.description);
    setBenefits(srv.benefits);
    setRecoveryInfo(srv.recoveryInfo);
    setCostRange(srv.costRange);
    setInsuranceNotes(srv.insuranceNotes);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description) return;

    setIsSubmitting(true);
    try {
      const payload = { name, description, benefits, recoveryInfo, costRange, insuranceNotes };
      if (editingId) {
        await updateServiceAction(editingId, payload);
      } else {
        await addServiceAction(payload);
      }
      window.location.reload();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
      setShowModal(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service? The AI will forget this service's details, pricing, and insurance notes instantly.")) return;
    try {
      await deleteServiceAction(id);
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Action Bar */}
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
          Offered Services: {services.length}
        </span>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-xl hover:opacity-95 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Clinic Service
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 gap-6">
        {services.map((srv) => (
          <div key={srv.id} className="bg-card border border-border p-6 rounded-2xl shadow-xs hover:shadow-sm transition-all space-y-6">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-border/40 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-foreground">{srv.name}</h3>
                  <div className="text-[10px] text-muted-foreground">ID: {srv.id}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenEdit(srv)}
                  className="p-1.5 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
                  title="Edit service"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(srv.id)}
                  className="p-1.5 rounded-lg border border-border hover:bg-rose-500/10 text-rose-500 hover:border-rose-500/20 transition-all"
                  title="Delete service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Overview</h4>
              <p className="text-xs text-foreground leading-relaxed font-semibold">
                {srv.description}
              </p>
            </div>

            {/* Sub-grid of detailed info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
              
              {/* Left Column: Benefits & Recovery */}
              <div className="space-y-4">
                <div className="space-y-1 bg-muted/20 p-4 rounded-xl border">
                  <h5 className="font-bold text-foreground flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider text-primary">
                    <Check className="w-3.5 h-3.5" /> Key Clinical Benefits
                  </h5>
                  <p className="text-muted-foreground font-medium">{srv.benefits}</p>
                </div>

                <div className="space-y-1 bg-muted/20 p-4 rounded-xl border">
                  <h5 className="font-bold text-foreground flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider text-primary">
                    <Clock className="w-3.5 h-3.5" /> Recovery Expectations
                  </h5>
                  <p className="text-muted-foreground font-medium">{srv.recoveryInfo}</p>
                </div>
              </div>

              {/* Right Column: Pricing & Insurance */}
              <div className="space-y-4">
                <div className="space-y-1 bg-muted/20 p-4 rounded-xl border">
                  <h5 className="font-bold text-foreground flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider text-primary">
                    <DollarSign className="w-3.5 h-3.5" /> Expected Cost Range
                  </h5>
                  <p className="text-muted-foreground font-medium font-mono">{srv.costRange}</p>
                </div>

                <div className="space-y-1 bg-muted/20 p-4 rounded-xl border">
                  <h5 className="font-bold text-foreground flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider text-primary">
                    <HeartHandshake className="w-3.5 h-3.5" /> Insurance Notes
                  </h5>
                  <p className="text-muted-foreground font-medium">{srv.insuranceNotes}</p>
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* ADD/EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setShowModal(false)} />
          
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 relative shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">
                {editingId ? "Edit Clinic Service" : "Add Clinic Service"}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Service Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dental Implants"
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Overview / Description</label>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the medical service or treatment in detail..."
                  rows={3}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Key Benefits</label>
                  <textarea
                    value={benefits}
                    onChange={(e) => setBenefits(e.target.value)}
                    placeholder="Prevents bone loss, restores biting power..."
                    rows={3}
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Recovery Info</label>
                  <textarea
                    value={recoveryInfo}
                    onChange={(e) => setRecoveryInfo(e.target.value)}
                    placeholder="Takes 7-10 days initially, 3-6 months for osseointegration..."
                    rows={3}
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Expected Cost Range</label>
                  <input
                    type="text"
                    value={costRange}
                    onChange={(e) => setCostRange(e.target.value)}
                    placeholder="e.g. $3,000 - $5,000"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Insurance Notes</label>
                  <textarea
                    value={insuranceNotes}
                    onChange={(e) => setInsuranceNotes(e.target.value)}
                    placeholder="Delta Dental covers 50%, pre-authorization is required..."
                    rows={2}
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95"
                >
                  {isSubmitting ? "Saving..." : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
