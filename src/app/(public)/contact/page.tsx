"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    clinic: "",
    specialty: "Dental",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen py-16 md:py-24 max-w-4xl mx-auto px-4 flex flex-col items-center justify-center">
      <div className="w-full bg-card border border-border rounded-2xl shadow-sm p-8 md:p-12 space-y-8">
        
        {submitted ? (
          <div className="text-center py-12 space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold">Demo Booked Successfully!</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Thank you for requesting a demo for **{formData.clinic}**. A healthcare AI advisor will reach out to **{formData.email}** within 24 hours to schedule your walk-through.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-xs text-primary font-bold hover:underline"
            >
              Back to Form
            </button>
          </div>
        ) : (
          <>
            <div className="text-center space-y-2">
              <span className="text-primary text-xs font-bold uppercase tracking-wider">Book Consultation</span>
              <h1 className="text-3xl font-extrabold tracking-tight">Request a MedKnow Demo</h1>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Schedule a 15-minute screen share with our clinical integration team to see how your documents convert to AI vectors.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dr. John Doe"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Work Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john.doe@clinic.com"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Practice Name</label>
                  <input
                    type="text"
                    required
                    value={formData.clinic}
                    onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                    placeholder="Apex Health Group"
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Clinical Specialty</label>
                  <select
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    className="w-full p-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="Dental">Dental Care</option>
                    <option value="PrimaryCare">Primary General Medicine</option>
                    <option value="Specialty">Surgical Specialities</option>
                    <option value="Hospital">Hospital Networks</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground uppercase">Message / Questions</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us about the documents (PDFs, URLs, etc.) you would like your AI to be trained on..."
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full p-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-opacity text-sm shadow-md"
              >
                Schedule Free Assessment Call
              </button>
            </form>
          </>
        )}

      </div>
    </div>
  );
}
