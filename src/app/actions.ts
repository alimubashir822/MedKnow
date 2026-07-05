"use server";

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { 
  askClinicAI, 
  generateAIContentForService, 
  askClinicAIPersonalized, 
  evaluateStaffSimulation, 
  queryDigitalTwin 
} from '@/lib/ai';

// Toggle session active user
export async function switchSessionUserAction(email: string) {
  const cookieStore = await cookies();
  cookieStore.set('medknow_user_email', email, { path: '/' });
  revalidatePath('/');
}

// Organization settings
export async function updateOrgBrandingAction(data: {
  name: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  welcomeMessage: string;
}) {
  db.updateOrganization(data);
  db.addAuditLog("UPDATE_BRANDING", `Branding colors & details updated: Primary=${data.primaryColor}, Secondary=${data.secondaryColor}`);
  revalidatePath('/');
}

// FAQs
export async function addFAQAction(data: { question: string; answer: string; category: string; tag?: string; approved: boolean; approvedBy?: string }) {
  db.addFAQ(data);
  revalidatePath('/');
}

export async function updateFAQAction(id: string, data: { question: string; answer: string; category: string; tag?: string; approved: boolean; approvedBy?: string }) {
  db.updateFAQ(id, data);
  revalidatePath('/');
}

export async function deleteFAQAction(id: string) {
  db.deleteFAQ(id);
  revalidatePath('/');
}

// Doctors
export async function addDoctorAction(data: { 
  name: string; 
  bio: string; 
  specialties: string; 
  languages: string; 
  acceptedInsurance: string; 
  availability: string;
  protocols?: string;
  preferences?: string;
  postOpAdvice?: string;
}) {
  db.addDoctor(data);
  revalidatePath('/');
}

export async function updateDoctorAction(id: string, data: { 
  name: string; 
  bio: string; 
  specialties: string; 
  languages: string; 
  acceptedInsurance: string; 
  availability: string;
  protocols?: string;
  preferences?: string;
  postOpAdvice?: string;
}) {
  db.updateDoctor(id, data);
  revalidatePath('/');
}

export async function deleteDoctorAction(id: string) {
  db.deleteDoctor(id);
  revalidatePath('/');
}

// Services
export async function addServiceAction(data: { name: string; description: string; benefits: string; recoveryInfo: string; costRange: string; insuranceNotes: string }) {
  db.addService(data);
  revalidatePath('/');
}

export async function updateServiceAction(id: string, data: { name: string; description: string; benefits: string; recoveryInfo: string; costRange: string; insuranceNotes: string }) {
  db.updateService(id, data);
  revalidatePath('/');
}

export async function deleteServiceAction(id: string) {
  db.deleteService(id);
  revalidatePath('/');
}

// Procedures
export async function addProcedureAction(data: { name: string; description: string; preparation: string; recovery: string; risks: string; aftercare: string }) {
  db.addProcedure(data);
  revalidatePath('/');
}

export async function updateProcedureAction(id: string, data: { name: string; description: string; preparation: string; recovery: string; risks: string; aftercare: string }) {
  db.updateProcedure(id, data);
  revalidatePath('/');
}

export async function deleteProcedureAction(id: string) {
  db.deleteProcedure(id);
  revalidatePath('/');
}

// Documents
export async function uploadDocumentAction(data: { name: string; type: 'PDF' | 'URL' | 'DOC'; contentText: string; filePathOrUrl: string }) {
  db.addDocument(data);
  revalidatePath('/');
}

export async function deleteDocumentAction(id: string) {
  db.deleteDocument(id);
  revalidatePath('/');
}

// Knowledge Articles
export async function addArticleAction(data: { title: string; content: string; status: 'DRAFT' | 'AWAITING_APPROVAL' | 'PUBLISHED'; author: string; approvedBy?: string }) {
  db.addKnowledgeArticle(data);
  revalidatePath('/');
}

export async function updateArticleAction(id: string, data: { status: 'DRAFT' | 'AWAITING_APPROVAL' | 'PUBLISHED'; approvedBy?: string }) {
  db.updateKnowledgeArticle(id, data);
  revalidatePath('/');
}

export async function deleteArticleAction(id: string) {
  db.deleteKnowledgeArticle(id);
  revalidatePath('/');
}

// Patient conversations
export async function createConversationAction(patientName: string, platform: 'WEB' | 'WHATSAPP' | 'SMS' = 'WEB') {
  const conv = db.createConversation(patientName, platform);
  revalidatePath('/');
  return conv.id;
}

export async function sendPatientMessageAction(
  conversationId: string, 
  content: string,
  profile?: { age?: string; insurance?: string; language?: string }
) {
  // Add user query message
  db.addMessage(conversationId, { role: 'USER', content });
  
  // Ask AI
  const aiResponse = profile 
    ? await askClinicAIPersonalized(content, profile)
    : await askClinicAI(content);

  // If AI determines escalation is needed, update status
  if (aiResponse.needsEscalation) {
    db.updateConversationStatus(conversationId, 'ESCALATED');
  }

  // Add AI response message
  db.addMessage(conversationId, {
    role: 'ASSISTANT',
    content: aiResponse.answer,
    confidenceScore: aiResponse.confidence / 100,
    citations: aiResponse.citations,
  });

  revalidatePath('/');
}

export async function updateConversationStatusAction(id: string, status: 'ACTIVE' | 'ESCALATED' | 'RESOLVED') {
  db.updateConversationStatus(id, status);
  revalidatePath('/');
}

// AI Content Generation Utility
export async function generateServiceContentAction(serviceName: string) {
  const result = await generateAIContentForService(serviceName);
  // Log generator action
  db.addAuditLog("GENERATE_CONTENT", `Generated content materials for service "${serviceName}"`);
  return result;
}

export async function askClinicAIAction(query: string) {
  return askClinicAI(query);
}

export async function askClinicAIPersonalizedAction(
  query: string,
  profile: { age?: string; insurance?: string; language?: string }
) {
  return askClinicAIPersonalized(query, profile);
}

export async function evaluateSimulationAction(persona: string, staffResponse: string) {
  const result = evaluateStaffSimulation(persona, staffResponse);
  
  // Persist result log
  db.addSimulationLog({
    persona,
    staffResponse,
    empathyScore: result.empathyScore,
    accuracyScore: result.accuracyScore,
    complianceScore: result.complianceScore,
    feedback: result.feedback
  });

  revalidatePath('/');
  return result;
}

export async function queryDigitalTwinAction(query: string) {
  return queryDigitalTwin(query);
}

export async function updateDoctorMemoryAction(
  id: string,
  protocols: string,
  preferences: string,
  postOpAdvice: string
) {
  db.updateDoctorPreferences(id, protocols, preferences, postOpAdvice);
  revalidatePath('/');
}

// Marketplace Import Server Action
export async function importMarketplacePackAction(packId: string) {
  const org = db.getOrganization();
  
  if (packId === "pack-ortho") {
    db.addFAQ({
      question: "How long is standard Invisalign treatment?",
      answer: "Invisalign aligners are typically worn for 12 to 18 months, requiring 22 hours of daily wear. Change out trays every 1-2 weeks as directed by Dr. Sarah Jenkins.",
      category: "Services",
      tag: "Orthodontics",
      approved: true,
      approvedBy: "Dr. Sarah Jenkins"
    });
    db.addFAQ({
      question: "Is Invisalign painful?",
      answer: "Minor pressure or soreness is expected for the first 2-3 days of each new tray set. This indicates active, correct tooth alignment.",
      category: "Services",
      tag: "Orthodontics",
      approved: true,
      approvedBy: "Dr. Sarah Jenkins"
    });
    db.addFAQ({
      question: "What is the cost of Invisalign?",
      answer: "Full Invisalign treatment at Apex Dental ranges from $4,000 to $6,500. Dental insurance PPO plans frequently cover up to $1,500 of the cost.",
      category: "Pricing",
      tag: "Orthodontics",
      approved: true,
      approvedBy: "Dr. Sarah Jenkins"
    });
    db.addAuditLog("MARKETPLACE_IMPORT", "Imported Invisalign Patient Education Pack.");
  } else if (packId === "pack-hipaa") {
    db.addFAQ({
      question: "Can I request my medical records?",
      answer: "Yes, under HIPAA rules you can submit a signed Record Release Form. Our office will provide copy files within 15-30 days.",
      category: "Policies",
      tag: "HIPAA",
      approved: true,
      approvedBy: "Legal Compliance"
    });
    db.addFAQ({
      question: "Are dental chats secure and HIPAA compliant?",
      answer: "Yes. All MedKnow AI text records, patient metrics, and citations are encrypted in transit using SSL/TLS and stored in encrypted formats at rest.",
      category: "Policies",
      tag: "Security",
      approved: true,
      approvedBy: "Legal Compliance"
    });
    db.addAuditLog("MARKETPLACE_IMPORT", "Imported HIPAA Policy FAQ templates.");
  } else if (packId === "pack-pediatric") {
    db.addFAQ({
      question: "When should my baby first visit the dentist?",
      answer: "Dr. Eliza Gonzalez advises a first pediatric checkup by age 1, or within six months of their first primary tooth erupting.",
      category: "Services",
      tag: "Pediatrics",
      approved: true,
      approvedBy: "Dr. Eliza Gonzalez"
    });
    db.addFAQ({
      question: "Are child dental x-rays safe?",
      answer: "Yes. We use state-of-the-art low-dose digital x-rays, child-sized thyroid collars, and lead protective aprons to minimize exposure risks.",
      category: "Services",
      tag: "Pediatrics",
      approved: true,
      approvedBy: "Dr. Eliza Gonzalez"
    });
    db.addAuditLog("MARKETPLACE_IMPORT", "Imported Pediatric Clinic FAQ templates.");
  }

  revalidatePath('/');
}

// Staff Internal SOP Semantic search simulation
export async function askStaffAIAction(query: string) {
  const text = query.toLowerCase();

  if (text.includes("consent") || text.includes("form") || text.includes("sign")) {
    return {
      answer: "The Dental Implant Surgical Consent Form (v2.4) is located under path `/SOPs/Clinical/Consent_v2.pdf`. Staff rule: Confirm signature is obtained and scanned to patient profile prior to prepping local anesthesia.",
      source: "SOPs/Clinical/Consent_v2.pdf (Page 3, Section A)",
      category: "Clinical Forms"
    };
  }

  if (text.includes("needle") || text.includes("sharps") || text.includes("injury") || text.includes("wound")) {
    return {
      answer: "Standard Needle-Stick & Sharps Protocol: 1. Wash wound immediately with antibacterial soap and warm water for 5 minutes. 2. Notify clinical director Dr. Sarah Jenkins. 3. Complete compliance incident log under `/SOPs/Compliance/Forms/Incident_Report.docx` within 2 hours.",
      source: "SOP-14: Infection Control Guidelines (Rev June 2026)",
      category: "Safety Compliance"
    };
  }

  if (text.includes("steril") || text.includes("autoclave") || text.includes("clean")) {
    return {
      answer: "Autoclave log sheet must be signed off daily at 8:00 AM by lead clinical assistant. Autoclave cycle reports and sterilization temperature parameters are logged in spreadsheet `SOPs/Compliance/Autoclave_Steril_Log.xlsx`.",
      source: "SOP-09: Instrument Sterilization Protocols",
      category: "Operations"
    };
  }

  return {
    answer: "No specific SOP matches found. Suggested keywords for staff search: 'consent form', 'sharps injury', 'autoclave cycle'.",
    source: "SOP Index Directory",
    category: "General Information"
  };
}
