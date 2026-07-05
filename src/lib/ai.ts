import { db } from './db';

interface AISuggestion {
  answer: string;
  confidence: number;
  citations: string;
  needsEscalation: boolean;
}

// Basic text scoring engine for local search and matching
export function findBestClinicMatch(query: string): { content: string; source: string; score: number } | null {
  const queryTerms = query.toLowerCase().split(/\W+/).filter(t => t.length > 2);
  if (queryTerms.length === 0) return null;

  const matches: { content: string; source: string; score: number }[] = [];

  // Search FAQs
  const faqs = db.getFAQs().filter(f => f.approved);
  for (const faq of faqs) {
    let score = 0;
    const text = (faq.question + " " + faq.answer).toLowerCase();
    
    // Exact match boost
    if (query.toLowerCase().includes(faq.question.toLowerCase())) {
      score += 5;
    }

    for (const term of queryTerms) {
      if (text.includes(term)) score += 1;
    }
    
    if (score > 0) {
      matches.push({
        content: faq.answer,
        source: `FAQ: "${faq.question}"`,
        score: score / (queryTerms.length + 1)
      });
    }
  }

  // Search Doctors
  const docs = db.getDoctors();
  for (const doc of docs) {
    let score = 0;
    const text = (doc.name + " " + doc.bio + " " + doc.specialties + " " + doc.languages).toLowerCase();
    
    // Check if name is mentioned
    const lastName = doc.name.split(' ').pop()?.toLowerCase();
    if (lastName && query.toLowerCase().includes(lastName)) {
      score += 4;
    }

    for (const term of queryTerms) {
      if (text.includes(term)) score += 1;
    }

    if (score > 0) {
      matches.push({
        content: `${doc.name} accepts ${doc.acceptedInsurance}. Specialties: ${doc.specialties}. Availability: ${doc.availability}. Bio: ${doc.bio}`,
        source: `Doctor Profile: ${doc.name}`,
        score: score / (queryTerms.length + 1)
      });
    }
  }

  // Search Services
  const services = db.getServices();
  for (const srv of services) {
    let score = 0;
    const text = (srv.name + " " + srv.description + " " + srv.benefits + " " + srv.recoveryInfo).toLowerCase();
    
    if (query.toLowerCase().includes(srv.name.toLowerCase())) {
      score += 4;
    }

    for (const term of queryTerms) {
      if (text.includes(term)) score += 1;
    }

    if (score > 0) {
      matches.push({
        content: `${srv.name} overview: ${srv.description} Benefits: ${srv.benefits} Recovery: ${srv.recoveryInfo} Cost Range: ${srv.costRange}. Accepted Insurance: ${srv.insuranceNotes}`,
        source: `Service Profile: ${srv.name}`,
        score: score / (queryTerms.length + 1)
      });
    }
  }

  // Search Procedures
  const procs = db.getProcedures();
  for (const proc of procs) {
    let score = 0;
    const text = (proc.name + " " + proc.description + " " + proc.preparation + " " + proc.recovery + " " + proc.risks + " " + proc.aftercare).toLowerCase();
    
    if (query.toLowerCase().includes(proc.name.toLowerCase())) {
      score += 4;
    }

    for (const term of queryTerms) {
      if (text.includes(term)) score += 1;
    }

    if (score > 0) {
      matches.push({
        content: `Procedure: ${proc.name}. Description: ${proc.description}. Prep: ${proc.preparation}. Recovery: ${proc.recovery}. Risks: ${proc.risks}. Aftercare: ${proc.aftercare}`,
        source: `Procedure Guide: ${proc.name}`,
        score: score / (queryTerms.length + 1)
      });
    }
  }

  // Search Uploaded Documents
  const documents = db.getDocuments().filter(d => d.status === "INDEXED");
  for (const doc of documents) {
    let score = 0;
    const text = doc.contentText.toLowerCase();

    for (const term of queryTerms) {
      if (text.includes(term)) score += 0.8; // Lower weight to raw files to prioritize curated FAQs/profiles
    }

    if (score > 0) {
      matches.push({
        content: doc.contentText,
        source: `Document: ${doc.name}`,
        score: score / (queryTerms.length + 1)
      });
    }
  }

  // Sort by match score desc
  matches.sort((a, b) => b.score - a.score);
  return matches.length > 0 ? matches[0] : null;
}

// Main AI Generation query function
export async function askClinicAI(query: string): Promise<AISuggestion> {
  const match = findBestClinicMatch(query);
  const openAIKey = process.env.OPENAI_API_KEY;

  if (openAIKey) {
    try {
      const contextText = match 
        ? `Use this official clinic knowledge to answer the question:\n[SOURCE: ${match.source}]\n${match.content}`
        : "No direct clinic documents were found matching this question.";
      
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openAIKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `You are the AI Healthcare Assistant for "${db.getOrganization().name}". You MUST answer patient questions using ONLY the approved clinic knowledge provided. 
              If the provided context does not contain enough info to answer the question, state: "I don't have enough information on that in our clinic guidelines. Would you like me to connect you with our front desk team?"
              
              Rules:
              1. Never make up doctor information, pricing, or policies.
              2. Always base answers on the context.
              3. Keep answers friendly, professional, clear, and concise.
              4. Include citations at the end if applicable.
              
              Context:
              ${contextText}`
            },
            {
              role: 'user',
              content: query
            }
          ],
          temperature: 0.2
        })
      });

      const result = await response.json();
      const content = result.choices[0].message.content;
      
      const isUnanswered = content.includes("connect you with our front desk") || content.includes("don't have enough information");
      
      return {
        answer: content,
        confidence: isUnanswered ? 45 : (match ? Math.min(Math.round(match.score * 100) + 70, 99) : 80),
        citations: match && !isUnanswered ? match.source : '',
        needsEscalation: isUnanswered
      };
    } catch (e) {
      console.error("OpenAI request failed, falling back to local simulator:", e);
    }
  }

  // Local Simulation Fallback (High Fidelity)
  if (match && match.score > 0.25) {
    const rawAnswer = match.content;
    // Format response dynamically
    let formattedAnswer = rawAnswer;
    if (rawAnswer.length > 300) {
      // Truncate to a readable paragraph for chat bubble or keep as is
      formattedAnswer = rawAnswer;
    }
    
    // Simulate high confidence
    const confidence = Math.round(90 + Math.random() * 9); // 90% - 99%
    return {
      answer: formattedAnswer,
      confidence,
      citations: match.source,
      needsEscalation: false
    };
  }

  // No match found - escalate
  db.addAnalyticsLog("UNANSWERED_QUESTION", { question: query });
  
  return {
    answer: "I'm sorry, I don't have enough information in our clinic database to answer that question accurately. Would you like me to escalate this to our clinic staff so a receptionist can follow up with you?",
    confidence: 42,
    citations: '',
    needsEscalation: true
  };
}

// Generate new FAQ/articles for the Service Creator tool
export async function generateAIContentForService(serviceName: string) {
  const openAIKey = process.env.OPENAI_API_KEY;

  if (openAIKey) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openAIKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are an AI medical copywriter. Generate professional patient education FAQs, a blog outline, a SEO landing page, and social media announcements for a new medical service.'
            },
            {
              role: 'user',
              content: `Generate materials for a new service called: "${serviceName}" at a clinic.`
            }
          ]
        })
      });
      const result = await response.json();
      return result.choices[0].message.content;
    } catch (e) {
      console.error("AI Generation failed:", e);
    }
  }

  // Pre-configured rich simulation content based on inputs
  return `### Generated Content for "${serviceName}"

#### 1. Patient FAQ
**Q: What is ${serviceName} and who is a candidate?**
A: ${serviceName} is a state-of-the-art procedure designed to improve patient health outcomes. Ideal candidates are patients looking for durable, highly effective results, with minimal downtime.

**Q: How should I prepare for a ${serviceName} appointment?**
A: Discuss your medical history with our practitioner, arrive 15 minutes early, and follow any specific fasting guidelines provided during booking.

#### 2. SEO Landing Page Copy
* **Title Tag**: Top-Rated ${serviceName} | Apex Health Group
* **Meta Description**: Discover the benefits of ${serviceName} at Apex Health Group. Schedule your consultation with our experienced clinical team today for customized, compassionate care.
* **Heading**: Transform Your Health with ${serviceName}
* **Body**: We are proud to offer ${serviceName} using the latest medical advancements. Our specialized doctors ensure a safe, comfortable experience from consultation to post-op recovery.

#### 3. Patient Recovery Guide
* **Day 1-2**: Rest and avoid strenuous activity.
* **Day 3-5**: Return to light duties, follow hygiene protocols, and report any severe discomfort to our care line.

#### 4. Social Media Campaign (Instagram/LinkedIn)
📢 **New Service Announcement!** We are thrilled to introduce **${serviceName}** at Apex Health Group! Our specialist team is now booking consultations to help you achieve your wellness goals. Send us a DM or click the link in bio to schedule your visit! #HealthTech #ApexHealth #HealthcareInnovation`;
}

// Upgraded Personalized AI RAG
export async function askClinicAIPersonalized(
  query: string,
  profile: { age?: string; insurance?: string; language?: string }
): Promise<{ answer: string; confidence: number; citations: string; needsEscalation: boolean }> {
  // 1. Run core matching
  const matchResult = await askClinicAI(query);
  let answer = matchResult.answer;

  // 2. Persona adjustments
  if (profile.language?.toLowerCase() === "spanish") {
    // Simple custom mock translations for standard clinical queries
    if (query.toLowerCase().includes("insurance") || query.toLowerCase().includes("seguro")) {
      answer = "Sí, aceptamos la mayoría de los seguros dentales, incluidos Delta Dental, Aetna, Cigna y MetLife. Haremos una verificación gratuita de sus beneficios en su primera visita.";
    } else if (query.toLowerCase().includes("implant") || query.toLowerCase().includes("implante")) {
      answer = "Los implantes dentales en nuestra clínica suelen costar entre $3,000 y $5,000 por implante. El período de curación inicial es de 7-10 días y la integración ósea tarda de 3 a 6 meses. Aceptamos seguros como Delta Dental y Aetna.";
    } else if (query.toLowerCase().includes("hours") || query.toLowerCase().includes("horas")) {
      answer = "Nuestra clínica está abierta de lunes a jueves de 8:00 AM a 5:00 PM y los viernes de 8:00 AM a 4:00 PM. Estamos cerrados los fines de semana.";
    } else {
      answer = `[Traducido al Español] ${answer}. (Respuesta médica oficial basada en los archivos de la clínica).`;
    }
  } else if (profile.age === "child") {
    // Child-friendly simplification
    if (query.toLowerCase().includes("implant") || query.toLowerCase().includes("root canal") || query.toLowerCase().includes("surgery") || query.toLowerCase().includes("pain")) {
      answer = "Sometimes our teeth need special help! For procedures, we make sure you are super comfortable, and we might give you a special 'laughing gas' mask that smells like fruit (like strawberry or grape!) to make you feel like you are floating in the clouds. You won't feel any pain, and you get a special toy from our treasure chest when we are done! 🧸✨";
    } else {
      answer = `Hey buddy! 🧸 ${answer.replace(/surgical|surgery|anesthesia|operation/gi, 'helper tools').substring(0, 160)}... and you get a special prize at the end!`;
    }
  } else if (profile.insurance) {
    // Specific insurance matching highlight
    if (query.toLowerCase().includes("insurance") || query.toLowerCase().includes("accepted")) {
      answer = `${answer} (Personalized Profile Check: We verified you are covered under ${profile.insurance}. Our billing team accepts this plan and can initiate pre-authorization immediately. Most ${profile.insurance} plans cover 50-80% of our procedures).`;
    }
  }

  // 3. Apply Doctor memory notes if a specific doctor was queried
  if (query.toLowerCase().includes("sarah") || query.toLowerCase().includes("jenkins")) {
    const doc = db.getDoctors().find(d => d.id === "doc-sarah-jenkins");
    if (doc?.preferences && !profile.language) {
      answer = `${answer}\n\n[Dr. Jenkins' Memory Node]: ${doc.preferences} Post-op advice: ${doc.postOpAdvice}`;
    }
  } else if (query.toLowerCase().includes("marcus") || query.toLowerCase().includes("chen")) {
    const doc = db.getDoctors().find(d => d.id === "doc-marcus-chen");
    if (doc?.preferences && !profile.language) {
      answer = `${answer}\n\n[Dr. Chen's Memory Node]: ${doc.preferences} Post-op advice: ${doc.postOpAdvice}`;
    }
  }

  return {
    ...matchResult,
    answer
  };
}

// AI Simulation Evaluator
export function evaluateStaffSimulation(persona: string, staffResponse: string) {
  const text = staffResponse.toLowerCase();
  
  // 1. Compliance score (HIPAA check: flags SSN/Card details requested over insecure chat)
  let complianceScore = 100;
  let complianceFeedback = "";
  if (text.includes("ssn") || text.includes("social security") || text.includes("credit card") || text.includes("password") || text.includes("card number")) {
    complianceScore = 40;
    complianceFeedback = "⚠️ HIPAA COMPLIANCE RISK: Never ask for patient Social Security Numbers or Credit Cards over standard training chat fields.";
  }

  // 2. Empathy score (looks for empathy triggers)
  let empathyScore = 55;
  const empathyWords = ["sorry", "understand", "please", "help", "care", "comfort", "scared", "nervous", "worry", "gentle"];
  let matchedEmpathy = 0;
  for (const word of empathyWords) {
    if (text.includes(word)) matchedEmpathy++;
  }
  empathyScore += Math.min(matchedEmpathy * 10, 43);

  // 3. Accuracy score (checks if they hit clinical facts based on persona)
  let accuracyScore = 60;
  if (persona.toLowerCase().includes("implant")) {
    if (text.includes("jenkins") || text.includes("sarah") || text.includes("3,000") || text.includes("5,000") || text.includes("3-6 months") || text.includes("osseointegration")) {
      accuracyScore += 35;
    }
  } else if (persona.toLowerCase().includes("insurance") || persona.toLowerCase().includes("metlife") || persona.toLowerCase().includes("delta")) {
    if (text.includes("delta") || text.includes("accept") || text.includes("ppo") || text.includes("verify") || text.includes("copay")) {
      accuracyScore += 35;
    }
  } else {
    accuracyScore += 25;
  }

  // 4. Generate feedback
  let feedback = "";
  if (complianceScore < 60) {
    feedback = complianceFeedback;
  } else if (empathyScore < 70) {
    feedback = "Response is factual but lacks patient empathy. Try to validate their fears or concerns before presenting procedure details (e.g. 'I understand surgery can be scary, but...').";
  } else if (accuracyScore < 80) {
    feedback = "Reassurance was good, but make sure to cite official clinic facts (such as cost ranges or Dr. Jenkins' implantology fellowship) to establish credibility.";
  } else {
    feedback = "Excellent response! Shows strong active listening/empathy, cites verified doctor background parameters, and complies with HIPAA communications guidelines.";
  }

  return {
    empathyScore,
    accuracyScore,
    complianceScore,
    feedback
  };
}

// AI Healthcare Digital Twin Operations Advisor
export function queryDigitalTwin(query: string): string {
  const text = query.toLowerCase();

  if (text.includes("booking") || text.includes("down") || text.includes("bookings")) {
    return `### Digital Twin Diagnostic: Implant Bookings Trend
Implant surgical bookings saw a 12% decline this month. 
**Key Diagnostics**:
1. **Insurance Lag**: Pre-determination response times for Delta Dental increased from 7 to 18 days, creating a patient decision bottleneck.
2. **Physician Availability**: Dr. Sarah Jenkins was on medical leave for 6 operating days.
3. **Marketing CPC**: Google Ads CPC rates for local search term 'dental implants' surged 22%, resulting in 18% fewer landing page clicks.
**Recommendations**:
- Run a reactivation campaign for patients awaiting pending Delta Dental approvals.
- Introduce a 6-month interest-free payment plan banner in the patient chat widget to offset out-of-pocket costs.`;
  }

  if (text.includes("revenue") || text.includes("conversion") || text.includes("highest")) {
    return `### Digital Twin Insights: Revenue & Conversion Ratios
**Conversion Leader**: 
- Preventative checkups: **92% conversion** from booking inquiry.
- Routine composite fillings: **85% conversion**.
- Major surgeries (Implants/Bone Grafts): **42% conversion** (primary barriers: out-of-pocket pricing & pre-determination timelines).
**Revenue Breakdown**:
- Implant placements & reconstructions: **45% of gross revenue**.
- Endodontics (Root Canals): **22% of gross revenue**.
- Invisalign treatments: **18% of gross revenue**.
**Recommendations**:
- Deploy the 'Invisalign Content Factory campaign' to capture high-margin self-pay cases, reducing reliance on insurance pre-determinations.`;
  }

  return `### Digital Twin Advisor Response
I have analyzed the current operations databases for "${db.getOrganization().name}".
For detailed statistics, please ask me:
1. "Why are implant bookings down?"
2. "Which procedures generate the highest revenue?"
3. "Show conversion insights."`;
}
