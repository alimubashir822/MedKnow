"use client";

import { useState } from "react";
import { Doctor } from "@/lib/initialData";
import { addDoctorAction, updateDoctorAction, deleteDoctorAction } from "@/app/actions";
import { 
  Stethoscope, Plus, Trash2, Edit, X, Calendar, 
  MapPin, HeartHandshake, Languages, GraduationCap 
} from "lucide-react";

interface DoctorsClientProps {
  initialDoctors: Doctor[];
}

export default function DoctorsClient({ initialDoctors }: DoctorsClientProps) {
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [specialties, setSpecialties] = useState("");
  const [languages, setLanguages] = useState("");
  const [acceptedInsurance, setAcceptedInsurance] = useState("");
  const [availability, setAvailability] = useState("");
  const [protocols, setProtocols] = useState("");
  const [preferences, setPreferences] = useState("");
  const [postOpAdvice, setPostOpAdvice] = useState("");

  const handleOpenAdd = () => {
    setEditingId(null);
    setName("");
    setBio("");
    setSpecialties("");
    setLanguages("");
    setAcceptedInsurance("");
    setAvailability("");
    setProtocols("");
    setPreferences("");
    setPostOpAdvice("");
    setShowModal(true);
  };

  const handleOpenEdit = (doc: Doctor) => {
    setEditingId(doc.id);
    setName(doc.name);
    setBio(doc.bio);
    setSpecialties(doc.specialties);
    setLanguages(doc.languages);
    setAcceptedInsurance(doc.acceptedInsurance);
    setAvailability(doc.availability);
    setProtocols(doc.protocols || "");
    setPreferences(doc.preferences || "");
    setPostOpAdvice(doc.postOpAdvice || "");
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !bio) return;

    setIsSubmitting(true);
    try {
      const payload = { 
        name, 
        bio, 
        specialties, 
        languages, 
        acceptedInsurance, 
        availability,
        protocols: protocols || undefined,
        preferences: preferences || undefined,
        postOpAdvice: postOpAdvice || undefined
      };
      if (editingId) {
        await updateDoctorAction(editingId, payload);
      } else {
        await addDoctorAction(payload);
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
    if (!confirm("Are you sure you want to delete this doctor profile? The AI will forget this practitioner immediately.")) return;
    try {
      await deleteDoctorAction(id);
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
          Total Physicians: {doctors.length}
        </span>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-xl hover:opacity-95 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Doctor Profile
        </button>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {doctors.map((doc) => (
          <div key={doc.id} className="bg-card border border-border p-6 rounded-2xl shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              {/* Card Header */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-foreground">{doc.name}</h3>
                    <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                      Specialist Physician
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenEdit(doc)}
                    className="p-1.5 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
                    title="Edit profile"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="p-1.5 rounded-lg border border-border hover:bg-rose-500/10 text-rose-500 hover:border-rose-500/20 transition-all"
                    title="Delete profile"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Bio */}
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                {doc.bio}
              </p>

              {/* Details Tags */}
              <div className="space-y-2 pt-2 border-t border-border/40 text-[11px] text-foreground font-semibold">
                
                <div className="flex gap-2 items-start">
                  <GraduationCap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted-foreground mr-1">Specialties:</span>
                    <span className="text-foreground">{doc.specialties || "General Practice"}</span>
                  </div>
                </div>

                <div className="flex gap-2 items-start">
                  <Languages className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted-foreground mr-1">Languages:</span>
                    <span className="text-foreground">{doc.languages || "English"}</span>
                  </div>
                </div>

                <div className="flex gap-2 items-start">
                  <HeartHandshake className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted-foreground mr-1">Insurance:</span>
                    <span className="text-foreground">{doc.acceptedInsurance || "Contact office"}</span>
                  </div>
                </div>

                <div className="flex gap-2 items-start">
                  <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted-foreground mr-1">Availability:</span>
                    <span className="text-foreground">{doc.availability || "By appointment"}</span>
                  </div>
                </div>

                {/* Doctor Memory Node Section */}
                {(doc.protocols || doc.preferences || doc.postOpAdvice) && (
                  <div className="bg-primary/5 p-3 rounded-xl border border-primary/10 mt-3 space-y-1.5 text-[10px] leading-relaxed">
                    <span className="font-bold text-primary uppercase block tracking-wider">🧠 Doctor AI Memory Node</span>
                    {doc.protocols && (
                      <div>
                        <span className="text-muted-foreground mr-1 font-semibold">Protocols:</span>
                        <span className="text-foreground font-semibold">{doc.protocols}</span>
                      </div>
                    )}
                    {doc.preferences && (
                      <div>
                        <span className="text-muted-foreground mr-1 font-semibold">Preferences:</span>
                        <span className="text-foreground font-semibold">{doc.preferences}</span>
                      </div>
                    )}
                    {doc.postOpAdvice && (
                      <div>
                        <span className="text-muted-foreground mr-1 font-semibold">Post-Op Advice:</span>
                        <span className="text-foreground font-semibold">{doc.postOpAdvice}</span>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>

            <div className="text-[10px] text-muted-foreground flex justify-between items-center border-t border-border/20 pt-3">
              <span>ID: {doc.id}</span>
              <span className="font-bold text-emerald-500">✓ AI Trained</span>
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
                {editingId ? "Edit Doctor Profile" : "Add Doctor Profile"}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Physician Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. Sarah Jenkins"
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Doctor Biography</label>
                <textarea
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Detail schooling, specialized certifications, medical experiences..."
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Specialties</label>
                  <input
                    type="text"
                    value={specialties}
                    onChange={(e) => setSpecialties(e.target.value)}
                    placeholder="Implantology, Periodontics"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Languages Spoken</label>
                  <input
                    type="text"
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                    placeholder="English, Spanish"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Accepted Insurance</label>
                  <input
                    type="text"
                    value={acceptedInsurance}
                    onChange={(e) => setAcceptedInsurance(e.target.value)}
                    placeholder="Delta Dental, Aetna"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase">Weekly Availability</label>
                  <input
                    type="text"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    placeholder="Mon, Wed, Fri (9am - 4pm)"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-xs"
                  />
                </div>
              </div>

              <div className="border-t border-border/40 pt-3 space-y-3">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                  🧠 Doctor Personal Brain Memory
                </span>
                
                <div className="space-y-2 text-xs">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-muted-foreground uppercase">Clinical Protocols</label>
                    <textarea
                      value={protocols}
                      onChange={(e) => setProtocols(e.target.value)}
                      placeholder="e.g. Prescribe Amoxicillin 500mg unless allergic. Standard surgical depth 4.3mm..."
                      rows={2}
                      className="w-full p-2 rounded-xl border border-border bg-card focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-muted-foreground uppercase">Personal Preferences</label>
                    <textarea
                      value={preferences}
                      onChange={(e) => setPreferences(e.target.value)}
                      placeholder="e.g. Prefers C-Tech implant systems. Schedules follow-ups at exactly 12 weeks..."
                      rows={2}
                      className="w-full p-2 rounded-xl border border-border bg-card focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-muted-foreground uppercase">Post-Op Instructions</label>
                    <textarea
                      value={postOpAdvice}
                      onChange={(e) => setPostOpAdvice(e.target.value)}
                      placeholder="e.g. Rinse with warm salt water. Do not use alcohol-based mouthwash..."
                      rows={2}
                      className="w-full p-2 rounded-xl border border-border bg-card focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-2 font-semibold">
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
                  {isSubmitting ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
