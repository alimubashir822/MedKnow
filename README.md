Created & Developed by [Mubashir Ali](#developer-creator) (Full-Stack Healthcare Technology Engineer | AI Healthcare Solutions Builder)

# MedKnow AI - Healthcare Knowledge Operating System (Healthcare Brain)

MedKnow AI is an enterprise-grade medical knowledge platform. Instead of acting as a simple, static Q&A chatbot, it aggregates clinic services, practitioner directories, accepted insurance plans, and guidelines manuals into an integrated, interactive clinical **Knowledge Graph**.

---

## 🚀 Key Platform Capabilities

1. **🏥 Centralized Knowledge Studio & Approvals**
   * Upload and process clinical PDFs, websites, and guidelines.
   * Direct workflow tracking from **Author** ➔ **Medical Reviewer** ➔ **Compliance Director** approval loops.

2. **🧠 Interactive SVG Knowledge Graph (`/graph`)**
   * Flowchart mapping treatment nodes to accepted insurance plans, source manuals, and specialists.
   * Focus shifting: clicking any node centers the network layout on that node dynamically.

3. **🤖 Clinic Digital Twin Operations Advisor (`/twin`)**
   * Real-time metrics showing **Overall Knowledge Health** ring gauges, coverage metrics, and gap trackers.
   * Natural language advisor diagnosing booking bottlenecks, conversion ratios, and procedure margins.

4. **🧸 Multi-Tone Patient Personalization Engine (`/chat`)**
   * Simulated demographic adjustments: English/Spanish translations, simple pediatric summaries (Kid mode), and custom accepted insurance plans.

5. **🎓 Staff Onboarding Simulation Arena (`/simulator`)**
   * Interactive training console matching trainees against nervous or agitated patients.
   * Grades replies on Empathy, Accuracy, and HIPAA compliance (alerts on insecure SSN/Credit Card logs).

6. **🛒 Knowledge Marketplace (`/marketplace`)**
   * One-click imports of templates including Invisalign libraries, pediatric FAQ sets, and HIPAA policies.

7. **⌨️ Global Command Palette (Ctrl+K / ⌘K)**
   * Instant search dropdown menus jump directly to physicians, pages, and treatment profiles.

8. **🖥️ Multi-Channel Publishing Simulator (`/publishing`)**
   * Universal Fact Modifier showing changes updating simultaneously across mockup screens representing Web Chat, Patient Portal, WhatsApp, and Check-In Kiosks.

---

## 🛠️ Technology Stack

* **Frontend Framework**: Next.js 15+ (App Router, Turbopack)
* **Styling Engine**: Tailwind CSS v4 + Vanilla CSS
* **Database**: Prisma + PostgreSQL (with fallback simulation saving to local `src/lib/database.json` if database URL is offline)
* **Icons Library**: Lucide React
* **AI Utilities**: OpenAI completions wrapper fallback simulator

---

## 🚀 Startup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Set Up (Optional)
Specify your `DATABASE_URL` in `.env` and sync models:
```bash
npx prisma db push
```
*(If no `DATABASE_URL` is provided, the platform automatically starts in **Local Simulation Mode** writing dynamic updates directly to `/src/lib/database.json`).*

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build Production Bundle
```bash
npm run build
```

---

<a id="developer-creator"></a>
## 👤 Developer & Creator

I am a Full-Stack Healthcare Technology Developer specializing in building modern, scalable, and AI-powered healthcare platforms. I create high-performance digital solutions using React.js, Next.js, TypeScript, and Tailwind CSS to deliver fast, secure, and user-friendly experiences.

My expertise covers complete application development, from frontend architecture and responsive interfaces to backend systems powered by Node.js, REST APIs, GraphQL, PostgreSQL, and Prisma ORM. I build reliable platforms designed for scalability, performance, and long-term growth.

I work with modern cloud infrastructure including AWS, Vercel Edge, Google Cloud, Cloudflare CDN, Docker, and CI/CD pipelines to deploy secure and optimized applications.

With a strong focus on healthcare technology, I develop solutions including patient portals, AI automation systems, EHR integrations, and healthcare applications built around industry standards such as FHIR APIs and HIPAA compliance requirements.

My goal is to combine modern software engineering, cloud technologies, and healthcare innovation to help organizations build smarter digital experiences that improve patient engagement, operational efficiency, and healthcare delivery.

### 📫 Connect with Me

- 💼 **LinkedIn**: <a href="https://linkedin.com/in/mubashirali822" target="_blank" rel="noopener noreferrer">mubashirali822</a>
- 📧 **Email**: <a href="mailto:alimubashir822@gmail.com" target="_blank" rel="noopener noreferrer">alimubashir822@gmail.com</a>
- 🌐 **Website**: <a href="https://www.medclinicx.com/" target="_blank" rel="noopener noreferrer">medclinicx.com</a>
- 🏥 **View More Healthcare Solutions**: <a href="https://www.medclinicx.com/demo" target="_blank" rel="noopener noreferrer">medclinicx.com/demo</a>

⭐ *Building the next generation of digital healthcare technology.*
