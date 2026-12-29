// ─── Content model ────────────────────────────────────────────────────────────
// Edit THIS FILE ONLY to update copy, links, and media.
//
// Adding / swapping media is a ONE-LINE edit inside the media[] array.
// Drop files into public/media/ and reference them as '/media/filename.mp4'.
// Mix freely - type is auto-detected from the extension or URL:
//   .mp4 / .webm / .mov   → <video autoPlay muted playsInline>
//   .png / .jpg / .gif / .webp / .avif / .svg → <img>
//   youtube.com / youtu.be → YouTube iframe embed
//   vimeo.com              → Vimeo iframe embed
//   empty array            → "Walkthrough coming soon" fallback
//
// Résumé: replace public/resume.pdf (same filename) and push - the link never changes.
// ─────────────────────────────────────────────────────────────────────────────

export type IconType = 'wave' | 'bubble' | 'layers' | 'code';

export interface Project {
  slug: string;
  title: string;
  icon: IconType;
  description: string;
  tags: string[];
  /** Drop in any mix of file paths or URLs - type auto-detected. */
  media: string[];
  repo?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    slug: 'otto',
    title: 'Otto - cloud-native AI coding agent',
    icon: 'code',
    description:
      'Give it a GitHub repo and a task in chat; it works in an isolated Kubernetes sandbox and comes back with a pull request. Stateless async LLM worker, one sandbox Job per session over per-session RabbitMQ queues, event-sourced session log in Postgres streamed live over LISTEN/NOTIFY + WebSockets, GitHub App auth, 600+ tests.',
    tags: ['Python', 'Go', 'FastAPI', 'Kubernetes', 'RabbitMQ', 'PostgreSQL', 'GitHub Apps', 'React'],
    media: [],
    demo: 'https://otto.taufi.dev',
    repo: 'https://github.com/Taufik041/otto',
  },
  {
    slug: 'flow-generator',
    title: 'Spec-to-WhatsApp-Flow RAG agent',
    icon: 'bubble',
    description:
      'Internal agent that turns PDF, image and text specs into production WhatsApp Flow JSON, bilingual English/Odia. RAG over the Flows spec and existing services, FastAPI microservices, PostgreSQL, Next.js chat UI. Cut manual flow authoring by ~90% across government services.',
    tags: ['RAG', 'Agentic workflows', 'LangChain', 'FastAPI', 'WhatsApp Flows', 'Next.js'],
    media: [],
  },
  {
    slug: 'langgenie',
    title: 'langgenie.ai - distributed speech AI',
    icon: 'wave',
    description:
      'Fault-tolerant, message-driven speech platform: RabbitMQ, PostgreSQL and FastAPI with streaming results and priority queues, running 100+ concurrent jobs on a minimum of 2 autoscaling GPU workers, with a sharded database designed to scale to 1,000. Fine-tuned OpenAI Whisper for Odia detection, transcription and translation at ~90% accuracy. Moving model serving to Kubernetes with KServe/vLLM and KEDA queue-depth autoscaling.',
    tags: ['RabbitMQ', 'FastAPI', 'Whisper', 'GPU autoscaling', 'KEDA', 'vLLM'],
    media: [],
    demo: 'https://langgenie.taufi.dev',
  },
  {
    slug: 'eks-gitops',
    title: 'Production GitOps platform on AWS EKS',
    icon: 'layers',
    description:
      'EKS 1.31 provisioned with Terraform (S3 remote state), a multi-service FastAPI + Postgres + Redis + RabbitMQ stack shipped as a Helm chart through ArgoCD. GitHub Actions builds SHA-tagged images per service and commits them to Helm values; traffic via Gateway API (NGINX Gateway Fabric), secrets via External Secrets Operator with EKS Pod Identity - no static credentials.',
    tags: ['Terraform', 'AWS EKS', 'Helm', 'ArgoCD', 'Gateway API', 'External Secrets', 'GitHub Actions'],
    media: [],
    repo: 'https://github.com/Taufik041/todo',
  },
];

// ─── Personal info ────────────────────────────────────────────────────────────
export const person = {
  name:         'Taufik Khan',
  role:         'Backend & platform engineer',
  location:     'Bhubaneswar, India',
  locationNote: 'Open to relocation / remote',
  availability: 'Open to backend, platform and DevOps roles - remote or relocation.',
  headline:     'I build systems that stay calm when thousands of people hit them at once.',
  subline:
    'I own the Revenue and CHSE services on Odisha\u2019s WhatsApp government platform - 75,000+ citizens served - and build message-driven backends, speech AI and GitOps on Kubernetes, plus Otto, a cloud-native coding agent, on the side.',
  github:   'https://github.com/Taufik041',
  linkedin: 'https://www.linkedin.com/in/taufik-khan/',
  resume:   '/resume.pdf',          // replace public/resume.pdf to update
  resumes: [
    { label: 'Backend résumé', href: '/resume-backend.pdf' },
    { label: 'Cloud / DevOps résumé', href: '/resume-cloud.pdf' },
  ],
  email:    'hello@taufi.dev',
};

// ─── Experience (newest first) ───────────────────────────────────────────────
export interface Experience {
  company:  string;
  title:    string;
  period:   string;
  location: string;
  domain:   string;
  bullets:  string[];
}

export const experiences: Experience[] = [
  {
    company:  'Bipros',
    title:    'Software Engineer',
    period:   'May 2025 - Present',
    location: 'Bhubaneswar, Odisha',
    domain:   'Backend, DevOps, GenAI',
    bullets: [
      'Own the Revenue Department services on Odisha\u2019s WhatsApp government-services platform, a team-built system handling 320,000+ citizen applications across 30+ departments on FastAPI and RabbitMQ.',
      'Grew Revenue into the busiest department on the platform: 75,000+ citizens served and nearly 50% of all platform traffic, absorbing a launch-day peak of 10,800+ applications with a 99% success rate.',
      'Shipped 15+ Revenue services as WhatsApp Flows - residence, income and caste certificates, mutation, legal heir, land conversion and partition, Bhulekh RoR lookup, grievances. A citizen finishes an application in a median of 1.4 minutes.',
      'Integrated IGR e-Registration services (certified copy, marriage registration under Sections 5 and 15, encumbrance certificate, society registration, status and certificate download) and VATIS dealer VAT/CST registration for the Commercial Taxes & GST department into WhatsApp Flows, working directly against each department\u2019s APIs.',
      'Launched CHSE Odisha services on WhatsApp - marksheet and certificate verification, migration and provisional certificates, authentication of originals - serving 2,000+ students in the first three months.',
      'Spearheaded a RAG-based internal agent that turns PDF, image and text specs into production WhatsApp Flow JSON (bilingual English/Odia), cutting manual flow authoring by 90%.',
      'Architected langgenie.ai, a distributed speech AI platform: fault-tolerant, message-driven backend on RabbitMQ, PostgreSQL and FastAPI, with streaming results and priority queues across autoscaling GPU workers (minimum 2), handling 100+ concurrent jobs and designed to scale to 1,000 on a sharded database.',
      'Created the data pipeline to fine-tune OpenAI Whisper for Odia detection, transcription and translation, reaching ~90% accuracy on regional datasets.',
    ],
  },
];

// ─── About blurb ─────────────────────────────────────────────────────────────
export const about = {
  lead: "I'm a backend and platform engineer in Bhubaneswar. I build the systems behind public digital services - high-concurrency WhatsApp pipelines, speech AI, and the Kubernetes infrastructure that keeps them running.",
  body: "I care about software that stays quiet under load: fault-tolerant queues, clean job lifecycles, GitOps you can trust, and platforms that scale to zero when no one's looking. Lately that means LLM agents too - a RAG agent that writes WhatsApp Flows at work, and Otto, a cloud-native coding agent that turns a chat message into a pull request.",
};

// ─── Stack (grouped) ─────────────────────────────────────────────────────────
export interface StackGroup {
  label: string;
  items: string[];
}

export const stack: StackGroup[] = [
  {
    label: 'Languages & Backend',
    items: ['Python', 'Go', 'SQL', 'Bash / Shell scripting', 'FastAPI', 'REST APIs', 'WebSockets', 'Microservices', 'Event-driven architecture', 'Distributed systems'],
  },
  {
    label: 'GenAI & Agents',
    items: ['LLM applications', 'Agentic AI', 'RAG', 'Prompt engineering', 'Tool / function calling', 'MCP', 'LangChain', 'Vector databases (Qdrant)', 'Embeddings', 'OpenAI Whisper', 'vLLM'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['AWS (EKS, EC2, S3, IAM)', 'Linux', 'Docker', 'Kubernetes', 'Helm', 'CI/CD (GitHub Actions)', 'GitOps (Argo CD)', 'Infrastructure as Code (Terraform)', 'KEDA autoscaling', 'Secrets management (External Secrets Operator)', 'Nginx'],
  },
  {
    label: 'Monitoring & Observability',
    items: ['Prometheus', 'Grafana', 'Structured logging', 'Alerting', 'Health checks', 'Production troubleshooting', 'Root cause analysis'],
  },
  {
    label: 'Data & Integrations',
    items: ['PostgreSQL', 'Redis', 'RabbitMQ', 'Message queues', 'WhatsApp Cloud API (Flows, Webhooks)', 'GitHub Apps', 'Git'],
  },
];
