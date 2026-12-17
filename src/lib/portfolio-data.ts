/**
 * All site content lives in this file.
 *
 * ──────────────────────────────────────────────────────────────
 *  TODO before going live — search this file for "TODO":
 *   1. profile.email        → your real email
 *   2. profile.bookingUrl   → your GHL calendar link (embed URL)
 *   3. profile.portrait     → your photo, e.g. "/camile.jpg" (put it in /public)
 *   4. profile.videoUrl     → your intro video embed link (optional)
 *   5. profile.linkedin / profile.github → your profile links (optional)
 *   6. Project images       → add screenshots to /public/projects and set `image`
 * ──────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Camile Espiritu",
  firstName: "Camile",
  role: "AI Automation Specialist",
  location: "Philippines",
  email: "you@example.com", // TODO: your real email
  bookingUrl: "", // TODO: GHL calendar embed URL (e.g. https://api.leadconnectorhq.com/widget/booking/...)
  videoUrl: "", // TODO (optional): intro video embed URL (YouTube/Loom/Vimeo embed link)
  portrait: "", // TODO: e.g. "/camile.jpg" (file in /public). Leave empty to show initials.
  linkedin: "", // TODO (optional)
  github: "", // TODO (optional)
  headline: "Turn every lead into a booked call,",
  headlineAccent: "on autopilot.",
  intro:
    "I'm Camile. I build the funnels, follow-ups and AI agents that capture your leads, reply in minutes and book your calls, so your business keeps moving while you focus on the work.",
  audience: "Service businesses, coaches, agencies and consultants.",
};

/** Where the main "Book a call" buttons point. */
export const ctaHref = profile.bookingUrl || `mailto:${profile.email}`;

export const tools = [
  "GoHighLevel",
  "Make",
  "n8n",
  "Zapier",
  "Vapi",
  "Supabase",
  "OpenRouter",
  "Gemini",
  "Slack",
  "Google Workspace",
  "SendGrid",
];

export const services = [
  {
    icon: "bot",
    title: "AI agents & voice bots",
    text: "Support agents that answer from your own documents, and voice agents that take calls and book appointments.",
  },
  {
    icon: "workflow",
    title: "Workflow automation",
    text: "Make, n8n and Zapier systems that connect your apps and remove the manual copy-paste.",
  },
  {
    icon: "layers",
    title: "CRM & pipeline setup",
    text: "GoHighLevel pipelines, lead routing and email/SMS follow-up sequences that run on their own.",
  },
  {
    icon: "funnel",
    title: "Funnels & websites",
    text: "Booking, lead and sales funnels designed to turn visitors into conversations.",
  },
  {
    icon: "calendar",
    title: "Booking & payments",
    text: "Calendars, reminders, proposals and payment collection in one smooth flow.",
  },
  {
    icon: "user",
    title: "Client onboarding systems",
    text: "Automated welcome emails, resources and set-up steps so new clients start strong.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Discovery & strategy",
    text: "A free call to understand your business, your goals and where leads are slipping through.",
  },
  {
    step: "02",
    title: "System design & build",
    text: "I build the funnel, automations and CRM setup, and test everything with real data before launch.",
  },
  {
    step: "03",
    title: "Launch & optimize",
    text: "I watch the system closely at launch and fix issues fast, so it works the way you expect.",
  },
  {
    step: "04",
    title: "Scale & support",
    text: "Ongoing improvements and support as your business grows, with clear documentation you can use.",
  },
];

export const faqs = [
  {
    q: "How long does it take to see results?",
    a: "It depends on what we're building. After the discovery call I'll give you a clear timeline, so you know what to expect and when.",
  },
  {
    q: "Do I need technical knowledge?",
    a: "No. I handle the setup and walk you through how to use it, with simple documentation you can come back to.",
  },
  {
    q: "What if it doesn't fit my business?",
    a: "Every system is designed around your process, not copied from a template. If something doesn't fit, we adjust it.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on the scope. After a short discovery call I'll send you a clear quote.",
  },
  {
    q: "Can you work with the tools I already use?",
    a: "Yes. I connect to the tools you already have, such as your CRM, email, calendar and spreadsheets, whenever it makes sense.",
  },
];

export type CaseStudy = {
  problem: string;
  workflow: string[];
  delivers: string[];
  note?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  kind: "automation" | "funnel";
  status: string;
  tags: string[];
  tools: string[];
  summary: string;
  /** TODO: add a screenshot, e.g. "/projects/ai-customer-support.png" (file in /public/projects) */
  image?: string;
  alt: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "ai-customer-support",
    title: "AI Customer Support Assistant",
    subtitle: "Email triage and draft replies",
    kind: "automation",
    status: "Demo build",
    tags: ["AI & Automation"],
    tools: ["Make", "Gmail", "Gemini", "Google Sheets"],
    summary:
      "Reads incoming support emails, sorts them by category and priority, logs each one, and drafts a reply for review.",
    alt: "Make scenario connecting Gmail, Gemini, Google Sheets and Gmail drafts",
    caseStudy: {
      problem:
        "Support inboxes fill up with emails that all need reading, sorting and answering. Replies are slow and inconsistent, and there's no clear record of what came in.",
      workflow: [
        "Make watches the Gmail inbox for new support emails (it checks every 15 minutes).",
        "Gemini reads each message and returns structured data: customer name and email, request category, priority, a short summary, the action required, the team it belongs to, a suggested reply and a confidence score.",
        "Every email is logged as a new row in Google Sheets, with the status set to “New”.",
        "The suggested reply is saved as a Gmail draft so a person can review it before anything is sent.",
      ],
      delivers: [
        "Every incoming email is classified and logged in one place.",
        "A reply draft is ready to review, and nothing is sent automatically.",
        "A confidence score is recorded with each reply.",
      ],
      note: "This is a demo project built with sample emails, not a live client system.",
    },
  },
  {
    slug: "support-agent-knowledge-base",
    title: "Support Agent with a Knowledge Base",
    subtitle: "Answers customer questions on Facebook Messenger",
    kind: "automation",
    status: "Demo build",
    tags: ["AI & Automation"],
    tools: ["n8n", "Google Docs", "Facebook Messenger", "AI agent"],
    summary:
      "An AI agent that answers customer questions using a Google Doc as its knowledge base.",
    alt: "n8n workflow with a webhook, an AI agent and a Google Docs knowledge base",
    caseStudy: {
      problem:
        "Customers keep asking the same questions, and the answers already exist in a document. Someone still has to look them up and reply by hand.",
      workflow: [
        "A customer message arrives on Facebook Messenger and reaches n8n through a webhook (one path handles Meta's verification, the other handles incoming messages).",
        "An n8n AI agent reads the question.",
        "The agent looks up the answer in a Google Doc that serves as the knowledge base.",
        "The agent replies to the customer in the chat.",
      ],
      delivers: [
        "Customer questions get answered from your own information.",
        "The knowledge lives in a Google Doc, so updating an answer means editing the doc.",
      ],
      note: "This is a demo project built for a test setup, not a live client system.",
    },
  },
  {
    slug: "multi-client-lead-followup",
    title: "Multi-Client Lead Follow-Up System",
    subtitle: "One reusable setup for many clients",
    kind: "automation",
    status: "Demo build",
    tags: ["AI & Automation", "CRM"],
    tools: ["Make", "Google Sheets", "Slack", "Gmail"],
    summary:
      "Handles everything after a lead fills in a form: client lookup, duplicate check, team alert and the first follow-up email.",
    alt: "Make scenario with a webhook, router, Slack alert and follow-up email",
    caseStudy: {
      problem:
        "Agencies that run funnels for several clients often end up rebuilding the same follow-up automation again and again, which is slow and easy to get wrong.",
      workflow: [
        "A form submission reaches Make through a webhook, carrying a client ID.",
        "The client ID is looked up in a Google Sheet to find that client's details.",
        "A data store checks whether the lead has been seen before, and a router splits duplicates from new leads.",
        "For a new lead, a Slack notification goes out and the first follow-up email is sent, with the reply-to set to the client's real inbox.",
      ],
      delivers: [
        "One scenario serves many clients, driven by the client ID rather than copies of the same automation.",
        "Duplicate leads are caught before they get a second email.",
        "Designed to move to SendGrid with domain authentication for production sending.",
      ],
      note: "This is a demo build. The intake scenario is working, and the multi-email follow-up sequence is the next part of the project.",
    },
  },
  {
    slug: "shorts-reels-pipeline",
    title: "Short-Form Video Pipeline",
    subtitle: "Auto-creates and posts YouTube Shorts and Reels",
    kind: "automation",
    status: "Demo build",
    tags: ["AI & Automation", "Content"],
    tools: ["n8n", "Gemini", "Magic Hour API", "YouTube", "Facebook Graph API"],
    summary:
      "Generates a video idea, creates the clip with AI, and publishes it to YouTube Shorts and Facebook Reels on a schedule.",
    alt: "n8n workflow generating a video with AI and publishing it to YouTube and Facebook",
    caseStudy: {
      problem:
        "Posting short-form video consistently takes a lot of manual work: coming up with ideas, producing the clip, and uploading it to each platform.",
      workflow: [
        "A schedule trigger starts the workflow.",
        "Gemini writes the prompt for the video.",
        "The Magic Hour API generates the clip, and the workflow waits and checks the status until it's ready.",
        "The finished video is downloaded, then uploaded to YouTube and sent to Facebook through the Graph API.",
      ],
      delivers: [
        "A video goes from idea to YouTube upload with no manual steps.",
        "Facebook Reels are created through the Graph API (as drafts in my tests).",
      ],
      note: "This is a demo project that uses the free tier of the video API, so clips are low resolution.",
    },
  },
  {
    slug: "booking-funnel-home-services",
    title: "Booking Funnel for a Home Services Business",
    subtitle: "Funnel design",
    kind: "funnel",
    status: "Funnel design",
    tags: ["Funnels", "Home Services"],
    tools: ["GoHighLevel"],
    summary: "A booking funnel that guides visitors from landing page to scheduled appointment.",
    alt: "Booking funnel for a home services business",
  },
  {
    slug: "booking-funnel-real-estate",
    title: "Booking Funnel for a Real Estate Company",
    subtitle: "Funnel design",
    kind: "funnel",
    status: "Funnel design",
    tags: ["Funnels", "Real Estate"],
    tools: ["GoHighLevel"],
    summary: "A booking funnel built for real estate leads to schedule calls and viewings.",
    alt: "Booking funnel for a real estate company",
  },
  {
    slug: "lead-funnel-pilates-studio",
    title: "Lead Funnel for a Pilates Studio",
    subtitle: "Funnel design",
    kind: "funnel",
    status: "Funnel design",
    tags: ["Funnels", "Fitness & Wellness"],
    tools: ["GoHighLevel"],
    summary: "A lead capture funnel designed to bring new members through the studio's door.",
    alt: "Lead funnel for a Pilates studio",
  },
  {
    slug: "hybrid-saas-funnel-fintech",
    title: "Hybrid SaaS Funnel for a Fintech Company",
    subtitle: "Funnel design",
    kind: "funnel",
    status: "Funnel design",
    tags: ["Funnels", "Fintech"],
    tools: ["GoHighLevel"],
    summary: "A hybrid funnel that combines sign-ups and demo bookings for a software product.",
    alt: "Hybrid SaaS funnel for a fintech company",
  },
  {
    slug: "sales-funnel-financial-consulting",
    title: "Sales Funnel for a Financial Consulting Firm",
    subtitle: "Funnel design",
    kind: "funnel",
    status: "Funnel design",
    tags: ["Funnels", "Consulting"],
    tools: ["GoHighLevel"],
    summary: "A sales funnel that presents the firm's offer and moves prospects toward a consultation.",
    alt: "Sales funnel for a financial consulting firm",
  },
];

export const featuredProjects = projects.filter((p) => p.kind === "automation").slice(0, 3);

export const filterChips = [
  "All",
  "AI & Automation",
  "Funnels",
  "Home Services",
  "Real Estate",
  "Fitness & Wellness",
  "Fintech",
  "Consulting",
];

export const socials = [
  { label: "Email", href: `mailto:${profile.email}` },
  ...(profile.linkedin ? [{ label: "LinkedIn", href: profile.linkedin }] : []),
  ...(profile.github ? [{ label: "GitHub", href: profile.github }] : []),
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
