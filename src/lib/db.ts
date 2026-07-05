import fs from 'fs';
import path from 'path';
import * as initial from './initialData';

const DB_FILE_PATH = path.join(process.cwd(), 'src', 'lib', 'database.json');

// Interface for the entire database contents
export interface DatabaseSchema {
  organization: initial.Organization;
  users: initial.User[];
  doctors: initial.Doctor[];
  services: initial.Service[];
  faqs: initial.FAQ[];
  procedures: initial.Procedure[];
  insurancePlans: initial.InsurancePlan[];
  documents: initial.Document[];
  knowledgeArticles: initial.KnowledgeArticle[];
  conversations: initial.Conversation[];
  auditLogs: initial.AuditLog[];
  analyticsLogs: initial.AnalyticsLog[];
  simulations: initial.SimulationLog[];
  competitorIntel: initial.CompetitorIntel[];
}

// In-memory cache for hot loads
let cachedDb: DatabaseSchema | null = null;

// Read database from file system
function readDb(): DatabaseSchema {
  if (cachedDb) return cachedDb;

  try {
    if (fs.existsSync(DB_FILE_PATH)) {
      const fileContent = fs.readFileSync(DB_FILE_PATH, 'utf-8');
      cachedDb = JSON.parse(fileContent);
      return cachedDb!;
    }
  } catch (error) {
    console.error("Failed to read database.json, initializing from seeds:", error);
  }

  // Fallback / initialization
  const initialDb: DatabaseSchema = {
    organization: initial.INITIAL_ORGANIZATION,
    users: initial.INITIAL_USERS,
    doctors: initial.INITIAL_DOCTORS,
    services: initial.INITIAL_SERVICES,
    faqs: initial.INITIAL_FAQS,
    procedures: initial.INITIAL_PROCEDURES,
    insurancePlans: initial.INITIAL_INSURANCE_PLANS,
    documents: initial.INITIAL_DOCUMENTS,
    knowledgeArticles: initial.INITIAL_KNOWLEDGE_ARTICLES,
    conversations: initial.INITIAL_CONVERSATIONS,
    auditLogs: initial.INITIAL_AUDIT_LOGS,
    analyticsLogs: initial.INITIAL_ANALYTICS,
    simulations: initial.INITIAL_SIMULATIONS,
    competitorIntel: initial.INITIAL_COMPETITORS,
  };

  writeDb(initialDb);
  return initialDb;
}

// Write database to file system
function writeDb(db: DatabaseSchema) {
  cachedDb = db;
  try {
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (error) {
    console.error("Failed to write to database.json:", error);
  }
}

// Exportable CRUD functions
export const db = {
  // Organization
  getOrganization: (): initial.Organization => {
    return readDb().organization;
  },
  updateOrganization: (updates: Partial<initial.Organization>): initial.Organization => {
    const data = readDb();
    data.organization = { ...data.organization, ...updates };
    writeDb(data);
    return data.organization;
  },

  // Users
  getUsers: (): initial.User[] => {
    return readDb().users;
  },
  getUserByEmail: (email: string): initial.User | undefined => {
    return readDb().users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  // Doctors
  getDoctors: (): initial.Doctor[] => {
    return readDb().doctors;
  },
  addDoctor: (doc: Omit<initial.Doctor, 'id' | 'organizationId'>): initial.Doctor => {
    const data = readDb();
    const newDoc: initial.Doctor = {
      ...doc,
      id: `doc-${Math.random().toString(36).substr(2, 9)}`,
      organizationId: data.organization.id,
    };
    data.doctors.push(newDoc);
    writeDb(data);
    db.addAuditLog("ADD_DOCTOR", `Added doctor profile for ${newDoc.name}`);
    return newDoc;
  },
  updateDoctor: (id: string, updates: Partial<initial.Doctor>): initial.Doctor => {
    const data = readDb();
    const index = data.doctors.findIndex(d => d.id === id);
    if (index === -1) throw new Error("Doctor not found");
    data.doctors[index] = { ...data.doctors[index], ...updates };
    writeDb(data);
    db.addAuditLog("UPDATE_DOCTOR", `Updated doctor profile for ${data.doctors[index].name}`);
    return data.doctors[index];
  },
  deleteDoctor: (id: string): void => {
    const data = readDb();
    const doc = data.doctors.find(d => d.id === id);
    data.doctors = data.doctors.filter(d => d.id !== id);
    writeDb(data);
    if (doc) db.addAuditLog("DELETE_DOCTOR", `Deleted doctor profile for ${doc.name}`);
  },

  // Services
  getServices: (): initial.Service[] => {
    return readDb().services;
  },
  addService: (srv: Omit<initial.Service, 'id' | 'organizationId'>): initial.Service => {
    const data = readDb();
    const newSrv: initial.Service = {
      ...srv,
      id: `srv-${Math.random().toString(36).substr(2, 9)}`,
      organizationId: data.organization.id,
    };
    data.services.push(newSrv);
    writeDb(data);
    db.addAuditLog("ADD_SERVICE", `Created service ${newSrv.name}`);
    return newSrv;
  },
  updateService: (id: string, updates: Partial<initial.Service>): initial.Service => {
    const data = readDb();
    const index = data.services.findIndex(s => s.id === id);
    if (index === -1) throw new Error("Service not found");
    data.services[index] = { ...data.services[index], ...updates };
    writeDb(data);
    db.addAuditLog("UPDATE_SERVICE", `Updated service details for ${data.services[index].name}`);
    return data.services[index];
  },
  deleteService: (id: string): void => {
    const data = readDb();
    const srv = data.services.find(s => s.id === id);
    data.services = data.services.filter(s => s.id !== id);
    writeDb(data);
    if (srv) db.addAuditLog("DELETE_SERVICE", `Deleted service ${srv.name}`);
  },

  // FAQs
  getFAQs: (): initial.FAQ[] => {
    return readDb().faqs;
  },
  addFAQ: (faq: Omit<initial.FAQ, 'id' | 'organizationId' | 'createdAt'>): initial.FAQ => {
    const data = readDb();
    const newFaq: initial.FAQ = {
      ...faq,
      id: `faq-${Math.random().toString(36).substr(2, 9)}`,
      organizationId: data.organization.id,
      createdAt: new Date().toISOString(),
    };
    data.faqs.push(newFaq);
    writeDb(data);
    db.addAuditLog("ADD_FAQ", `Added FAQ: ${newFaq.question}`);
    return newFaq;
  },
  updateFAQ: (id: string, updates: Partial<initial.FAQ>): initial.FAQ => {
    const data = readDb();
    const index = data.faqs.findIndex(f => f.id === id);
    if (index === -1) throw new Error("FAQ not found");
    data.faqs[index] = { ...data.faqs[index], ...updates };
    writeDb(data);
    db.addAuditLog("UPDATE_FAQ", `Updated FAQ details for ${data.faqs[index].question}`);
    return data.faqs[index];
  },
  deleteFAQ: (id: string): void => {
    const data = readDb();
    const faq = data.faqs.find(f => f.id === id);
    data.faqs = data.faqs.filter(f => f.id !== id);
    writeDb(data);
    if (faq) db.addAuditLog("DELETE_FAQ", `Deleted FAQ: ${faq.question}`);
  },

  // Procedures
  getProcedures: (): initial.Procedure[] => {
    return readDb().procedures;
  },
  addProcedure: (proc: Omit<initial.Procedure, 'id' | 'organizationId'>): initial.Procedure => {
    const data = readDb();
    const newProc: initial.Procedure = {
      ...proc,
      id: `proc-${Math.random().toString(36).substr(2, 9)}`,
      organizationId: data.organization.id,
    };
    data.procedures.push(newProc);
    writeDb(data);
    db.addAuditLog("ADD_PROCEDURE", `Added procedure details for ${newProc.name}`);
    return newProc;
  },
  updateProcedure: (id: string, updates: Partial<initial.Procedure>): initial.Procedure => {
    const data = readDb();
    const index = data.procedures.findIndex(p => p.id === id);
    if (index === -1) throw new Error("Procedure not found");
    data.procedures[index] = { ...data.procedures[index], ...updates };
    writeDb(data);
    db.addAuditLog("UPDATE_PROCEDURE", `Updated procedure ${data.procedures[index].name}`);
    return data.procedures[index];
  },
  deleteProcedure: (id: string): void => {
    const data = readDb();
    const proc = data.procedures.find(p => p.id === id);
    data.procedures = data.procedures.filter(p => p.id !== id);
    writeDb(data);
    if (proc) db.addAuditLog("DELETE_PROCEDURE", `Deleted procedure ${proc.name}`);
  },

  // Insurance Plans
  getInsurancePlans: (): initial.InsurancePlan[] => {
    return readDb().insurancePlans;
  },
  addInsurancePlan: (plan: Omit<initial.InsurancePlan, 'id' | 'organizationId'>): initial.InsurancePlan => {
    const data = readDb();
    const newPlan: initial.InsurancePlan = {
      ...plan,
      id: `ins-${Math.random().toString(36).substr(2, 9)}`,
      organizationId: data.organization.id,
    };
    data.insurancePlans.push(newPlan);
    writeDb(data);
    db.addAuditLog("ADD_INSURANCE", `Added insurance plan for ${newPlan.provider}`);
    return newPlan;
  },
  updateInsurancePlan: (id: string, updates: Partial<initial.InsurancePlan>): initial.InsurancePlan => {
    const data = readDb();
    const index = data.insurancePlans.findIndex(i => i.id === id);
    if (index === -1) throw new Error("Insurance plan not found");
    data.insurancePlans[index] = { ...data.insurancePlans[index], ...updates };
    writeDb(data);
    db.addAuditLog("UPDATE_INSURANCE", `Updated insurance details for ${data.insurancePlans[index].provider}`);
    return data.insurancePlans[index];
  },
  deleteInsurancePlan: (id: string): void => {
    const data = readDb();
    const plan = data.insurancePlans.find(i => i.id === id);
    data.insurancePlans = data.insurancePlans.filter(i => i.id !== id);
    writeDb(data);
    if (plan) db.addAuditLog("DELETE_INSURANCE", `Deleted insurance plan for ${plan.provider}`);
  },

  // Documents (Knowledge Studio content uploads)
  getDocuments: (): initial.Document[] => {
    return readDb().documents;
  },
  addDocument: (doc: Omit<initial.Document, 'id' | 'organizationId' | 'createdAt' | 'status'>): initial.Document => {
    const data = readDb();
    const newDoc: initial.Document = {
      ...doc,
      id: `doc-${Math.random().toString(36).substr(2, 9)}`,
      status: "INDEXED", // Pre-process it instantly for simulation
      organizationId: data.organization.id,
      createdAt: new Date().toISOString(),
    };
    data.documents.push(newDoc);
    writeDb(data);
    db.addAuditLog("UPLOAD_DOCUMENT", `Uploaded source document: ${newDoc.name}`);
    
    // Add to Analytics
    db.addAnalyticsLog("DOCUMENT_INDEXED", { name: newDoc.name, type: newDoc.type });
    
    return newDoc;
  },
  deleteDocument: (id: string): void => {
    const data = readDb();
    const doc = data.documents.find(d => d.id === id);
    data.documents = data.documents.filter(d => d.id !== id);
    writeDb(data);
    if (doc) db.addAuditLog("DELETE_DOCUMENT", `Deleted document source: ${doc.name}`);
  },

  // Knowledge Articles (Review & Approval Workflow)
  getKnowledgeArticles: (): initial.KnowledgeArticle[] => {
    return readDb().knowledgeArticles;
  },
  addKnowledgeArticle: (article: Omit<initial.KnowledgeArticle, 'id' | 'organizationId' | 'createdAt'>): initial.KnowledgeArticle => {
    const data = readDb();
    const newArticle: initial.KnowledgeArticle = {
      ...article,
      id: `art-${Math.random().toString(36).substr(2, 9)}`,
      organizationId: data.organization.id,
      createdAt: new Date().toISOString(),
    };
    data.knowledgeArticles.push(newArticle);
    writeDb(data);
    db.addAuditLog("CREATE_ARTICLE", `Created knowledge article: ${newArticle.title} (${newArticle.status})`);
    return newArticle;
  },
  updateKnowledgeArticle: (id: string, updates: Partial<initial.KnowledgeArticle>): initial.KnowledgeArticle => {
    const data = readDb();
    const index = data.knowledgeArticles.findIndex(a => a.id === id);
    if (index === -1) throw new Error("Article not found");
    data.knowledgeArticles[index] = { ...data.knowledgeArticles[index], ...updates };
    writeDb(data);
    db.addAuditLog("UPDATE_ARTICLE", `Updated article: ${data.knowledgeArticles[index].title} status to ${data.knowledgeArticles[index].status}`);
    return data.knowledgeArticles[index];
  },
  deleteKnowledgeArticle: (id: string): void => {
    const data = readDb();
    const art = data.knowledgeArticles.find(a => a.id === id);
    data.knowledgeArticles = data.knowledgeArticles.filter(a => a.id !== id);
    writeDb(data);
    if (art) db.addAuditLog("DELETE_ARTICLE", `Deleted article: ${art.title}`);
  },

  // Conversations & Interactive Chat
  getConversations: (): initial.Conversation[] => {
    return readDb().conversations;
  },
  getConversationById: (id: string): initial.Conversation | undefined => {
    return readDb().conversations.find(c => c.id === id);
  },
  createConversation: (patientName: string, platform: 'WEB' | 'WHATSAPP' | 'SMS' = 'WEB'): initial.Conversation => {
    const data = readDb();
    const newConv: initial.Conversation = {
      id: `conv-${Math.random().toString(36).substr(2, 9)}`,
      patientName,
      platform,
      status: "ACTIVE",
      organizationId: data.organization.id,
      createdAt: new Date().toISOString(),
      messages: [],
    };
    data.conversations.push(newConv);
    writeDb(data);
    return newConv;
  },
  addMessage: (conversationId: string, message: Omit<initial.Message, 'id' | 'conversationId' | 'createdAt'>): initial.Message => {
    const data = readDb();
    const convIndex = data.conversations.findIndex(c => c.id === conversationId);
    if (convIndex === -1) throw new Error("Conversation not found");

    const newMessage: initial.Message = {
      ...message,
      id: `msg-${Math.random().toString(36).substr(2, 9)}`,
      conversationId,
      createdAt: new Date().toISOString(),
    };

    data.conversations[convIndex].messages.push(newMessage);
    
    // Log analytical info
    if (message.role === 'USER') {
      db.addAnalyticsLog("QUESTION_ASKED", {
        question: message.content,
        platform: data.conversations[convIndex].platform
      });
    } else {
      // Keep track of average response metrics
      db.addAnalyticsLog("AI_RESPONSE", {
        confidenceScore: message.confidenceScore || 0.9,
        hasCitations: !!message.citations,
      });
    }

    writeDb(data);
    return newMessage;
  },
  updateConversationStatus: (id: string, status: 'ACTIVE' | 'ESCALATED' | 'RESOLVED'): initial.Conversation => {
    const data = readDb();
    const index = data.conversations.findIndex(c => c.id === id);
    if (index === -1) throw new Error("Conversation not found");
    data.conversations[index].status = status;
    writeDb(data);
    db.addAuditLog("UPDATE_CONVERSATION", `Conversation ${id} status set to ${status}`);
    return data.conversations[index];
  },

  // Audit Logs
  getAuditLogs: (): initial.AuditLog[] => {
    return readDb().auditLogs;
  },
  addAuditLog: (action: string, details: string, userEmail: string = "mubashir.ali@apexhealth.com"): void => {
    const data = readDb();
    const newLog: initial.AuditLog = {
      id: `log-${Math.random().toString(36).substr(2, 9)}`,
      action,
      details,
      userEmail,
      organizationId: data.organization.id,
      createdAt: new Date().toISOString(),
    };
    data.auditLogs.unshift(newLog); // Newest first
    writeDb(data);
  },

  // Analytics Logs
  getAnalyticsLogs: (): initial.AnalyticsLog[] => {
    return readDb().analyticsLogs;
  },
  addAnalyticsLog: (eventType: string, eventData: any): void => {
    const data = readDb();
    const newLog: initial.AnalyticsLog = {
      id: `an-${Math.random().toString(36).substr(2, 9)}`,
      eventType,
      eventData: typeof eventData === 'string' ? eventData : JSON.stringify(eventData),
      organizationId: data.organization.id,
      createdAt: new Date().toISOString(),
    };
    data.analyticsLogs.unshift(newLog);
    writeDb(data);
  },

  // Staff simulation logs
  getSimulations: (): initial.SimulationLog[] => {
    return readDb().simulations;
  },
  addSimulationLog: (log: Omit<initial.SimulationLog, 'id' | 'createdAt'>): initial.SimulationLog => {
    const data = readDb();
    const newLog: initial.SimulationLog = {
      ...log,
      id: `sim-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    data.simulations.unshift(newLog);
    writeDb(data);
    return newLog;
  },

  // Competitor Intelligence
  getCompetitors: (): initial.CompetitorIntel[] => {
    return readDb().competitorIntel;
  },
  addCompetitorIntel: (intel: Omit<initial.CompetitorIntel, 'id' | 'createdAt'>): initial.CompetitorIntel => {
    const data = readDb();
    const newIntel: initial.CompetitorIntel = {
      ...intel,
      id: `comp-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    data.competitorIntel.push(newIntel);
    writeDb(data);
    return newIntel;
  },

  // Doctor Memory Extensions
  updateDoctorPreferences: (id: string, protocols: string, preferences: string, postOpAdvice: string): void => {
    const data = readDb();
    const idx = data.doctors.findIndex(d => d.id === id);
    if (idx !== -1) {
      data.doctors[idx].protocols = protocols;
      data.doctors[idx].preferences = preferences;
      data.doctors[idx].postOpAdvice = postOpAdvice;
      writeDb(data);
      db.addAuditLog("UPDATE_DOCTOR_MEMORY", `Updated personal instructions for ${data.doctors[idx].name}`);
    }
  }
};
