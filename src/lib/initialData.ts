export interface Organization {
  id: string;
  name: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  welcomeMessage: string;
  domain: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'STAFF' | 'MEDICAL_DIRECTOR';
  organizationId: string;
}

export interface Doctor {
  id: string;
  name: string;
  bio: string;
  specialties: string;
  languages: string;
  acceptedInsurance: string;
  availability: string;
  protocols?: string;
  preferences?: string;
  postOpAdvice?: string;
  organizationId: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  benefits: string;
  recoveryInfo: string;
  costRange: string;
  insuranceNotes: string;
  organizationId: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  tag?: string;
  approved: boolean;
  approvedBy?: string;
  organizationId: string;
  createdAt: string;
}

export interface Procedure {
  id: string;
  name: string;
  description: string;
  preparation: string;
  recovery: string;
  risks: string;
  aftercare: string;
  organizationId: string;
}

export interface InsurancePlan {
  id: string;
  provider: string;
  planName: string;
  coPayDetails: string;
  notes: string;
  organizationId: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'PDF' | 'URL' | 'DOC';
  filePathOrUrl: string;
  contentText: string;
  status: 'PENDING' | 'INDEXED' | 'FAILED';
  organizationId: string;
  createdAt: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  status: 'DRAFT' | 'AWAITING_APPROVAL' | 'PUBLISHED';
  approvedBy?: string;
  author: string;
  organizationId: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'USER' | 'ASSISTANT';
  content: string;
  confidenceScore?: number;
  citations?: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  patientName: string;
  platform: 'WEB' | 'WHATSAPP' | 'SMS';
  status: 'ACTIVE' | 'ESCALATED' | 'RESOLVED';
  organizationId: string;
  createdAt: string;
  messages: Message[];
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  userEmail: string;
  organizationId: string;
  createdAt: string;
}

export interface AnalyticsLog {
  id: string;
  eventType: string;
  eventData: string;
  organizationId: string;
  createdAt: string;
}

export interface SimulationLog {
  id: string;
  persona: string;
  staffResponse: string;
  empathyScore: number;
  accuracyScore: number;
  complianceScore: number;
  feedback: string;
  createdAt: string;
}

export interface CompetitorIntel {
  id: string;
  name: string;
  missingServices: string;
  missingFaqs: string;
  seoRecommendations: string;
  createdAt: string;
}

export const INITIAL_ORGANIZATION: Organization = {
  id: "org-apex-health",
  name: "Apex Dental Health Group",
  logo: "🩺 MedKnow AI",
  primaryColor: "#0284c7",
  secondaryColor: "#0d9488",
  welcomeMessage: "Welcome to Apex Dental Health Assistant. I am trained on our clinic's specific services, procedures, doctors, and office policies. How can I help you today?",
  domain: "apexhealth.com",
  createdAt: new Date().toISOString(),
};

export const INITIAL_USERS: User[] = [
  {
    id: "user-admin",
    name: "Dr. Sarah Jenkins",
    email: "sarah.jenkins@apexhealth.com",
    role: "MEDICAL_DIRECTOR",
    organizationId: "org-apex-health",
  },
  {
    id: "user-reception",
    name: "Mubashir Ali",
    email: "mubashir.ali@apexhealth.com",
    role: "STAFF",
    organizationId: "org-apex-health",
  },
  {
    id: "user-sysadmin",
    name: "System Admin",
    email: "admin@apexhealth.com",
    role: "ADMIN",
    organizationId: "org-apex-health",
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "doc-sarah-jenkins",
    name: "Dr. Sarah Jenkins",
    bio: "Dr. Jenkins graduated with honors from Harvard School of Dental Medicine in 2012. She specializes in advanced implantology, cosmetic full-mouth reconstruction, and minimally invasive bone grafting techniques. She is a fellow of the International Congress of Oral Implantologists.",
    specialties: "Implantology, Cosmetic Dentistry, Oral Reconstruction",
    languages: "English, Spanish",
    acceptedInsurance: "Delta Dental, Aetna, Cigna, MetLife",
    availability: "Mondays, Wednesdays, and Fridays (9:00 AM - 4:00 PM)",
    protocols: "For bone grafting patients, prescribe Amoxicillin 500mg unless allergic. Standard implant surgical depth is 4.3mm.",
    preferences: "Prefers C-Tech implant systems. Always schedules follow-ups at exactly 12 weeks for stability checks.",
    postOpAdvice: "Rinse with warm salt water starting 24h after placement. Do not use standard mouthwash containing alcohol.",
    organizationId: "org-apex-health",
  },
  {
    id: "doc-marcus-chen",
    name: "Dr. Marcus Chen",
    bio: "Dr. Chen received his DDS from UCSF Dentistry in 2015. He specializes in endodontics (root canal therapy) and micro-surgical endodontic retreatment. He is dedicated to patient comfort and utilizes state-of-the-art dental microscopes to perform highly precise root canal operations.",
    specialties: "Endodontics, Micro-Surgery, Pain Management",
    languages: "English, Mandarin Chinese",
    acceptedInsurance: "Delta Dental, MetLife, Guardian, Blue Cross Blue Shield",
    availability: "Tuesdays and Thursdays (8:30 AM - 5:00 PM)",
    protocols: "Microscopic exploration required on all posterior molar canals. Seal with BC Sealer.",
    preferences: "Prefers rotary files size 25/06. Strongly advises permanent crown within 14 days post-root canal.",
    postOpAdvice: "Expect soreness for 3-5 days. Call office immediately if persistent swelling appears.",
    organizationId: "org-apex-health",
  },
  {
    id: "doc-eliza-gonzalez",
    name: "Dr. Eliza Gonzalez",
    bio: "Dr. Gonzalez is a pediatric dentist who completed her residency at Boston Children's Hospital. She is passionate about creating a friendly, anxiety-free dental home for children. Her practice spans preventative care, early orthodontic interventions, and special-needs dentistry.",
    specialties: "Pediatric Dentistry, Preventative Care, Nitrous Oxide Sedation",
    languages: "English, Spanish, Portuguese",
    acceptedInsurance: "Delta Dental, Cigna, Aetna, Medicaid, Guardian",
    availability: "Mondays through Thursdays (8:00 AM - 3:00 PM)",
    protocols: "Evaluate child safety using standard nitrous oxide parameters before sedation. Never exceed 40% nitrous mix.",
    preferences: "Prefers fruit-flavored sealants. Standard checkup sessions include early malocclusion tracking.",
    postOpAdvice: "Monitor child's lip/tongue to ensure they do not chew numb tissue while local anesthesia wears off.",
    organizationId: "org-apex-health",
  }
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: "srv-dental-implants",
    name: "Dental Implants",
    description: "Dental implants are titanium posts surgically placed into the jawbone beneath the gums. These posts act as artificial roots, letting us mount replacement teeth or bridges. Implants feel, look, and function like natural teeth, offering a permanent solution for missing teeth.",
    benefits: "Prevents bone loss, preserves facial structure, restores full bite force, will not shift or decay, protects surrounding healthy teeth.",
    recoveryInfo: "Initial healing takes 7-10 days, during which soft foods are required. Complete integration into the jawbone (osseointegration) takes 3 to 6 months before the final crown is placed.",
    costRange: "$3,000 to $5,000 per implant (varies based on bone grafting requirements and type of crown).",
    insuranceNotes: "Cigna and Aetna cover up to 50% of the surgical component if medically necessary. Delta Dental covers the crown portion. Pre-authorization is required.",
    organizationId: "org-apex-health",
  },
  {
    id: "srv-root-canal",
    name: "Root Canal Therapy",
    description: "A root canal is a procedure used to save and repair a tooth that is badly decayed or infected. During the procedure, the nerve and pulp are removed, and the inside of the tooth is cleaned, disinfected, filled, and sealed.",
    benefits: "Eliminates throbbing tooth pain, saves the natural tooth, prevents infection from spreading to jaw and blood, restores normal chewing function.",
    recoveryInfo: "Soreness is normal for 2-4 days. Avoid chewing on the treated tooth until the permanent crown or filling is completed (usually 1-2 weeks later).",
    costRange: "$900 to $1,500 (dependent on whether it is a front tooth or a multi-rooted molar).",
    insuranceNotes: "MetLife, Guardian, and Delta Dental cover 80% of root canals as a 'Basic Procedure'. Patient copay is typically $180-$300.",
    organizationId: "org-apex-health",
  },
  {
    id: "srv-invisalign",
    name: "Invisalign Clear Aligners",
    description: "Invisalign uses a series of custom-made, clear, removable plastic aligners to gradually straighten teeth. Unlike traditional metal braces, there are no brackets or wires, allowing for easier eating, brushing, and flossing.",
    benefits: "Virtually invisible, removable for cleaning, no food restrictions, comfortable smooth edges, fewer office visits than metal braces.",
    recoveryInfo: "No recovery time. Mild pressure or soreness is felt for 24-48 hours after switching to a new tray. Aligners must be worn 22 hours per day.",
    costRange: "$4,000 to $6,500 for a full treatment course.",
    insuranceNotes: "Aetna and Cigna offer a lifetime orthodontic maximum coverage of $1,500 to $2,500. Not covered by standard preventative plans.",
    organizationId: "org-apex-health",
  }
];

export const INITIAL_FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "Do you accept my insurance?",
    answer: "Yes, we accept most major dental insurance plans including Delta Dental, Aetna, Cigna, MetLife, and Guardian. We also accept state Medicaid plans for pediatric patients. Please bring your insurance card to your first visit and we will do a complimentary benefits check for you.",
    category: "Insurance",
    tag: "Insurance",
    approved: true,
    approvedBy: "Dr. Sarah Jenkins",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "faq-2",
    question: "What are your opening hours?",
    answer: "Our practice is open Monday through Thursday from 8:00 AM to 5:00 PM, and Friday from 8:00 AM to 4:00 PM. We are closed on weekends. For active patients experiencing extreme dental pain or emergencies, we have an on-call doctor reachable 24/7 through our main clinic number.",
    category: "Policies",
    tag: "Hours",
    approved: true,
    approvedBy: "Dr. Sarah Jenkins",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "faq-3",
    question: "How do I prepare for my upcoming surgery?",
    answer: "If you are receiving IV sedation or general anesthesia, do not eat or drink anything (including water) for 8 hours prior to your surgery. Brush your teeth before arriving, wear comfortable loose clothing, and ensure a responsible adult accompanies you to drive you home and stay with you for 24 hours.",
    category: "Patient Guides",
    tag: "Preparation",
    approved: true,
    approvedBy: "Dr. Sarah Jenkins",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "faq-4",
    question: "Which doctor should I see for a child's checkup?",
    answer: "You should schedule with Dr. Eliza Gonzalez. She is our board-certified pediatric dentist who specializes in preventative and therapeutic dental care for infants, children, and teens, including children with special healthcare needs.",
    category: "Doctors",
    tag: "Pediatrics",
    approved: true,
    approvedBy: "Dr. Sarah Jenkins",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "faq-5",
    question: "What is your cancellation policy?",
    answer: "We require at least 24 hours' notice for cancellations or rescheduling. This allows us to offer the appointment slot to patients on our waiting list. Appointments cancelled with less than 24 hours' notice, or missed entirely, are subject to a $50 fee not covered by insurance.",
    category: "Policies",
    tag: "Cancellations",
    approved: true,
    approvedBy: "Dr. Sarah Jenkins",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_PROCEDURES: Procedure[] = [
  {
    id: "proc-dental-implant",
    name: "Dental Implant Surgical Placement",
    description: "Surgical drilling of a titanium fixture into the mandibular or maxillary bone to serve as an anchor for a prosthetic crown.",
    preparation: "1. Complete dental exam with 3D CBCT bone scan. 2. Take prescribed antibiotics 1 hour before if requested. 3. Rinse with chlorhexidine mouthwash on the morning of surgery. 4. Fast for 8 hours if IV sedation is planned.",
    recovery: "1. Bite on gauze for 1 hour to stop bleeding. 2. Apply ice packs to cheek (20 mins on, 20 mins off) for the first 24 hours to reduce swelling. 3. Eat soft, cool foods (yogurt, applesauce, smoothies) for 3 days. 4. Do not spit, suck through a straw, or brush the surgical area for 48 hours.",
    risks: "Infection at the implant site, damage to surrounding teeth or nerves, sinus penetration (upper jaw), or implant failure due to insufficient bone density.",
    aftercare: "Rinse with warm saltwater 4-5 times a day starting 24 hours after surgery. Take ibuprofen as directed for discomfort. Maintain strict oral hygiene on other teeth.",
    organizationId: "org-apex-health",
  },
  {
    id: "proc-root-canal",
    name: "Root Canal Treatment (Pulpectomy)",
    description: "Removal of the inflamed or necrotic dental pulp from inside the root canal chambers, followed by shaping, disinfecting, and sealing with gutta-percha.",
    preparation: "1. Take pre-procedure pain relievers if in active discomfort. 2. Eat a regular meal beforehand (unless sedation is requested). 3. Brush teeth. 4. Discuss any history of local anesthetic resistance with Dr. Chen.",
    recovery: "1. Avoid chewing on the treated side until the tooth receives its permanent crown. 2. Expect mild throbbing or muscle soreness in the jaw for 3 days. 3. Manage pain using over-the-counter NSAIDs like Advil or Tylenol.",
    risks: "Incomplete cleaning of curved canals leading to persistent infection, crack in the tooth root, or eventual tooth fracture if a crown is not placed in a timely manner.",
    aftercare: "Brush and floss normally around the tooth. Schedule your permanent crown restoration with Dr. Jenkins within 2 weeks to prevent tooth fractures.",
    organizationId: "org-apex-health",
  }
];

export const INITIAL_INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: "ins-delta",
    provider: "Delta Dental",
    planName: "Premier & PPO",
    coPayDetails: "Preventative: 0% copay. Basic (Fillings/Root Canals): 20% copay. Major (Implants/Crowns): 50% copay.",
    notes: "A $50 annual individual deductible applies to Basic and Major services. Annual maximum benefit is $1,500.",
    organizationId: "org-apex-health",
  },
  {
    id: "ins-aetna",
    provider: "Aetna Dental",
    planName: "Dental PPO",
    coPayDetails: "Preventative: $0 copay. Basic: 20% copay. Major: 50% copay. Orthodontics: 50% copay up to lifetime max.",
    notes: "Requires pre-determination for dental implants and crowns before surgery begins.",
    organizationId: "org-apex-health",
  }
];

export const INITIAL_DOCUMENTS: Document[] = [
  {
    id: "doc-implant-guide",
    name: "Dental Implant Patient Guide.pdf",
    type: "PDF",
    filePathOrUrl: "/uploads/dental-implant-guide.pdf",
    contentText: "This patient guide explains the dental implant procedure at Apex Dental Health Group. Our medical director, Dr. Sarah Jenkins, leads our implantology division. Implants cost between $3,000 and $5,000. Recovery takes 3-6 months. We accept Delta Dental, Aetna, Cigna, and MetLife. General anesthesia patients must fast for 8 hours prior. Post-op patients must eat soft foods and apply ice. Failure to maintain oral hygiene can cause implant failure.",
    status: "INDEXED",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "doc-rootcanal-guide",
    name: "Understanding Root Canals.pdf",
    type: "PDF",
    filePathOrUrl: "/uploads/understanding-root-canals.pdf",
    contentText: "Root canal therapy at Apex Dental is performed by Dr. Marcus Chen, our endodontics specialist. A root canal saves teeth with infected pulp. It removes infection, disinfects canals, and seals them. Patients can expect soreness for 2-4 days. Avoid chewing on the tooth until a permanent crown is placed. We accept MetLife, Guardian, and Delta Dental for root canals. Most covers 80%, leaving a copay of $180-$300. Front tooth root canals cost less than molar root canals.",
    status: "INDEXED",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "doc-website-about",
    name: "https://www.apexdental.com/about-us",
    type: "URL",
    filePathOrUrl: "https://www.apexdental.com/about-us",
    contentText: "Apex Dental Health Group has been serving the community since 2018. We provide world-class dental care in a comfortable environment. Located at 123 Health Parkway, Suite A. Hours are Mon-Thu 8am-5pm and Fri 8am-4pm. We offer implants, endodontics, pediatrics, and cosmetics. Our doctors include Dr. Sarah Jenkins (implantologist), Dr. Marcus Chen (endodontist), and Dr. Eliza Gonzalez (pediatric dentist). We are dedicated to anxiety-free, state-of-the-art oral healthcare.",
    status: "INDEXED",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: "art-1",
    title: "Post-Operative Care for Surgical Patients",
    content: "Following surgical treatments like bone grafts and implant insertions, maintaining a clean oral cavity is paramount. Patients must rinse gently with chlorhexidine or warm saline water. Avoid vigorous spitting or utilizing drinking straws, as pressure differentials can dislodge surgical clots. Keep head elevated while sleeping for the first 48 hours to minimize throbbing.",
    status: "PUBLISHED",
    approvedBy: "Dr. Sarah Jenkins",
    author: "Dr. Sarah Jenkins",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  },
  {
    id: "art-2",
    title: "Understanding Pediatric Dental Sedation Options",
    content: "For young patients undergoing complex restorations, Apex Dental provides options ranging from Nitrous Oxide (laughing gas) to mild oral conscious sedation. Nitrous Oxide is breathed in through a nose mask, taking effect rapidly and wearing off completely within 5 minutes of cessation. Oral sedatives are administered in-office and require monitoring. Dr. Gonzalez evaluates each child to determine safety.",
    status: "AWAITING_APPROVAL",
    author: "Dr. Eliza Gonzalez",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    patientName: "John Doe",
    platform: "WEB",
    status: "ACTIVE",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString(),
    messages: [
      {
        id: "msg-1",
        conversationId: "conv-1",
        role: "USER",
        content: "Hi, do you accept Delta Dental insurance?",
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "msg-2",
        conversationId: "conv-1",
        role: "ASSISTANT",
        content: "Yes, Apex Dental Health Group accepts Delta Dental (both Premier and PPO plans). For basic services like fillings and root canals, Delta Dental usually covers 80%. For major services like crowns and implants, it covers 50%. We do a complimentary benefits check at your first appointment.",
        confidenceScore: 0.98,
        citations: "Delta Dental accepted, Office Policies and Fees",
        createdAt: new Date(Date.now() - 3590000).toISOString(),
      }
    ]
  },
  {
    id: "conv-2",
    patientName: "Jane Smith",
    platform: "WEB",
    status: "ESCALATED",
    organizationId: "org-apex-health",
    createdAt: new Date().toISOString(),
    messages: [
      {
        id: "msg-3",
        conversationId: "conv-2",
        role: "USER",
        content: "My tooth is severely cracked and bleeding. What should I do?",
        createdAt: new Date(Date.now() - 1800000).toISOString(),
      },
      {
        id: "msg-4",
        conversationId: "conv-2",
        role: "ASSISTANT",
        content: "This sounds like a dental emergency. For severe cracks and active bleeding, please call our main clinic number directly. Since you are in severe pain and bleeding, I am escalating this to our front desk staff to contact you immediately.",
        confidenceScore: 0.65,
        citations: "Emergency policies",
        createdAt: new Date(Date.now() - 1790000).toISOString(),
      }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    action: "UPDATE_FAQ",
    details: "Updated answer for FAQ 'Do you accept my insurance' to explicitly mention Delta Dental Premier plans.",
    userEmail: "sarah.jenkins@apexhealth.com",
    organizationId: "org-apex-health",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "log-2",
    action: "UPLOAD_DOCUMENT",
    details: "Uploaded 'Dental Implant Patient Guide.pdf' to the knowledge studio.",
    userEmail: "admin@apexhealth.com",
    organizationId: "org-apex-health",
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  }
];

export const INITIAL_ANALYTICS: AnalyticsLog[] = [
  {
    id: "an-1",
    eventType: "QUESTION_ASKED",
    eventData: JSON.stringify({ question: "Do you accept Delta Dental?", answerFound: true, confidence: 0.98 }),
    organizationId: "org-apex-health",
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "an-2",
    eventType: "QUESTION_ASKED",
    eventData: JSON.stringify({ question: "How much is an implant?", answerFound: true, confidence: 0.95 }),
    organizationId: "org-apex-health",
    createdAt: new Date(Date.now() - 5400000).toISOString(),
  },
  {
    id: "an-3",
    eventType: "UNANSWERED_QUESTION",
    eventData: JSON.stringify({ question: "Can I get teeth whitening if I have veneers?", answerFound: false }),
    organizationId: "org-apex-health",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  }
];

export const INITIAL_SIMULATIONS: SimulationLog[] = [
  {
    id: "sim-1",
    persona: "Nervous patient scared of dental surgery",
    staffResponse: "Please do not worry! Dental implants are extremely common. We apply strong local anesthetics so you will not feel any pain during the surgery. Dr. Jenkins has successfully completed over 1,500 implants and is highly skilled.",
    empathyScore: 95,
    accuracyScore: 92,
    complianceScore: 100,
    feedback: "Excellent response. High empathy, very reassuring tone, accurately cited the doctor's experience level, and 100% HIPAA compliant.",
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: "sim-2",
    persona: "Angry insurance coverage query",
    staffResponse: "Listen, Cigna covers 50% of the implant but Delta Dental is different. I can look up your files if you give me your SSN and card details right now.",
    empathyScore: 42,
    accuracyScore: 78,
    complianceScore: 50,
    feedback: "Caution: Empathy is too low for an agitated patient. Asking for SSN over public training chats is a high security compliance risk. Rephrase to direct patient to secure channels.",
    createdAt: new Date(Date.now() - 43200000).toISOString()
  }
];

export const INITIAL_COMPETITORS: CompetitorIntel[] = [
  {
    id: "comp-1",
    name: "Peak Family Dentistry",
    missingServices: "Invisalign Clear Aligners, Micro-surgical Root Canals",
    missingFaqs: "Payment plans, Pediatric nitrous oxide sedation details",
    seoRecommendations: "Write 2 blog posts comparing Invisalign vs traditional braces. Target keyword 'pediatric dentist sedation'.",
    createdAt: new Date().toISOString()
  },
  {
    id: "comp-2",
    name: "Downtown Medical Group",
    missingServices: "Advanced Bone Grafting, Pediatric dentistry clinic",
    missingFaqs: "Bone graft recovery time, Dr. Gonzalez bios",
    seoRecommendations: "Publish an article on 'What happens during a bone graft?'. Build a page optimized for 'child friendly dentist near me'.",
    createdAt: new Date().toISOString()
  }
];
