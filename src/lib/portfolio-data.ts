// All site copy lives here. Edit text, projects and documentation in this one file.

export type ProjectType = "Demo build" | "Zapier build" | "Funnel design";
export type Project = {
  type: ProjectType;
  cats: string[];
  title: string;
  body: string;
  tools: string;
  toolList: string[];
  img?: string;
  alt?: string;
  /** Screenshot of the GHL workflow connected to this funnel (card flips to it) */
  img2?: string;
  alt2?: string;
  flow?: string;
  /** Optional labels for the two sides of a flipping card and the second image in the pop-up */
  tag1?: string;
  tag2?: string;
  label2?: string;
  problem: string;
  features: string[];
  overview: string;
  steps: { t: string; p: string[] }[];
  value: string[];
  /** Replace with your real results */
  stats?: { value: string; label: string }[];
};

const D: ProjectType = "Demo build";
const Z: ProjectType = "Zapier build";
const F: ProjectType = "Funnel design";

export const site = {
  name: "Shaira Camile Espiritu",
  role: "AI Automation Specialist",
  location: "Philippines",
  email: "hello@shairacamile.com",
  /** GoHighLevel "Discovery Call" calendar, embedded in the contact section */
  bookingUrl: "https://api.leadconnectorhq.com/widget/bookings/camile-free-discovery-call",
  /**
   * Optional: an endpoint that books the call when a visitor picks "Book it for me" in the chat
   * (for example a Netlify function that creates the GHL appointment). It receives a JSON POST with
   * name, email, day, time, business, need and tools. Leave empty and the chat hands visitors your
   * booking page with their details filled in instead.
   */
  chatBookingEndpoint: "",
  /** Where every "Book a call" button scrolls to */
  bookAnchor: "/#book",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shaira-camile-espiritu/" },
    { label: "GitHub", href: "https://github.com/shaiicam" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~016e87ee18be2f3282" },
  ],
  hero: {
    kicker: "Systems & Automation",
    badge: "Available for new projects",
    headline: "Building intelligent systems that make businesses",
    headlineEm: "run better.",
    sub: "From AI agents and workflow automation to CRM integrations, I help businesses reduce manual work, improve operations, and create better customer experiences.",
    proof: "Specialized in GoHighLevel, Zapier, Make & n8n · Working with clients worldwide",
  },
};

export const tools = ["GoHighLevel", "n8n", "Make", "Zapier", "Vapi", "Apollo", "Supabase", "OpenRouter", "Gemini", "Slack", "Google Workspace", "SendGrid"];

export const flow = [
  { code: "Node 01", title: "Inquiry", body: "Forms, ads, DMs and calls captured instantly", icon: "M4 6h16v12H4zM4 7l8 6 8-6", delay: "0s" },
  { code: "Node 02", title: "CRM", body: "Tagged, qualified and routed automatically", icon: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3", delay: "2.6s" },
  { code: "Node 03", title: "AI follow-up", body: "SMS, email or a voice agent replies in minutes", icon: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z", delay: "5.3s" },
  { code: "Node 04", title: "Booked call", body: "On your calendar, with your team notified", icon: "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M9 15l2 2 4-4", delay: "7.3s" },
];

export type Service = {
  num: string;
  category: string;
  title: string;
  hook: string;
  icon: string;
  works: string[];
  description: string;
  includes: string[];
  setup: string[];
  tools: string[];
};

export const services: Service[] = [
  {
    num: "01", category: "Automation", title: "Workflow automation",
    hook: "Repetitive tasks turned into systems that run on their own.",
    icon: "M4 7h10M4 17h6M14 4l3 3-3 3M10 14l3 3-3 3M17 7h3M13 17h7",
    works: ["Zapier", "Make", "n8n", "Webhooks", "APIs"],
    description: "I connect the apps you already pay for so information moves by itself. New leads, orders, form entries and tasks land in the right place, with the right people notified, without anyone copying and pasting.",
    includes: ["Mapping the task you want gone, step by step", "Multi-step workflows with paths, filters, delays and loops", "Webhook and API connections between your tools", "Error alerts so nothing fails silently", "Written docs and a walkthrough video"],
    setup: ["Map the current process and where the hours leak", "Agree on scope, tools and what success looks like", "Build and test on your real accounts", "Launch, document and hand over"],
    tools: ["Zapier", "Make", "n8n", "Custom webhooks", "API integrations"],
  },
  {
    num: "02", category: "AI", title: "AI agents & voice bots",
    hook: "Assistants that answer, qualify and book your leads, even after hours.",
    icon: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
    works: ["Chat", "Voice", "Messenger", "Website", "Email"],
    description: "AI assistants that answer customer questions from your own knowledge base, qualify new leads and book them into your calendar, by chat or over the phone, at any hour.",
    includes: ["Chat agents that answer from your docs and FAQs", "Voice agents that pick up, qualify and book calls", "Qualification questions that match your offer", "Handoff to a human when the AI isn’t sure", "Conversation logs your team can review"],
    setup: ["Collect your FAQs, offers and booking rules", "Write the prompts and guardrails", "Connect the calendar, CRM and channels", "Test with real scenarios, then go live"],
    tools: ["Vapi", "OpenRouter", "Gemini", "n8n", "Google Docs"],
  },
  {
    num: "03", category: "CRM", title: "CRM & pipeline setup",
    hook: "Your CRM turned into your hardest-working sales tool.",
    icon: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6",
    works: ["GoHighLevel", "HubSpot", "Apollo", "Pipelines", "Tags"],
    description: "Pipelines, tags and automations set up so every contact is tracked, routed and followed up. Your CRM stops being a list of names and starts doing the sales admin for you.",
    includes: ["Pipeline stages that match how you actually sell", "Tags, custom fields and clean contact records", "Lead routing and team assignment", "Prospect sync and lead enrichment", "Simple reporting on what matters"],
    setup: ["Walk through your sales process and offers", "Design the pipeline, fields and tags", "Build the automations and migrate contacts", "Train your team and hand over"],
    tools: ["GoHighLevel", "HubSpot", "Apollo", "Pipeline design", "Lead scoring"],
  },
  {
    num: "04", category: "Funnels", title: "Funnels & websites",
    hook: "Leads come in, get nurtured and convert without you chasing them.",
    icon: "M3 4h18l-7 8v6l-4 2v-8z",
    works: ["GoHighLevel", "Landing pages", "Forms", "Email", "SMS"],
    description: "Landing pages and funnels built to turn visitors into booked calls, with every lead captured in your CRM and followed up by email and SMS automatically.",
    includes: ["Landing pages written and laid out for your offer", "Lead capture forms connected to your CRM", "Booking pages with confirmations", "Email and SMS nurture sequences", "Mobile-first pages built for ad traffic"],
    setup: ["Clarify the offer, audience and goal", "Map the funnel from first click to booked call", "Build the pages, forms and follow-up", "Test every path, launch and track"],
    tools: ["GoHighLevel", "Funnel builder", "Email sequences", "SMS", "Lead magnets"],
  },
  {
    num: "05", category: "Booking", title: "Booking & payments",
    hook: "Calendars, reminders and invoices that cut no-shows and late payments.",
    icon: "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4",
    works: ["Calendars", "Reminders", "Invoices", "Payments"],
    description: "Booking and payment flows that run themselves: clients pick a time, get reminders, and receive invoices and receipts without your team sending a single message by hand.",
    includes: ["Calendar setup with availability and buffers", "Confirmation and reminder sequences", "No-show and reschedule follow-ups", "Invoice and payment reminders", "Team notifications for new bookings"],
    setup: ["List your services, durations and rules", "Set up calendars and payment steps", "Build reminders and follow-ups", "Test bookings end to end and go live"],
    tools: ["GHL Calendars", "Appointment reminders", "Invoices", "Payment links"],
  },
  {
    num: "06", category: "Onboarding", title: "Client onboarding systems",
    hook: "New clients welcomed, set up and kicked off without a single copy-paste.",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6",
    works: ["Asana", "Google Drive", "Gmail", "Slack", "Forms"],
    description: "The moment a client signs or pays, their folders, tasks, welcome email and team alerts are created automatically, so every new client gets the same smooth start.",
    includes: ["Welcome emails with the right documents attached", "Client folders and project tasks created automatically", "Intake forms that feed your CRM and project tool", "Team alerts in Slack", "A repeatable checklist for every new client"],
    setup: ["Map your current onboarding steps", "Decide the trigger: signed, paid or approved", "Build the folders, tasks, emails and alerts", "Run a test client through, then go live"],
    tools: ["Asana", "Google Drive", "Gmail", "Slack", "AI emails"],
  },
];

export const steps = [
  { n: "01", title: "Map", body: "We walk through the task you want gone. I map every step, tool and hand-off, and show you where the hours leak." },
  { n: "02", title: "Build", body: "I build and test the workflow on your real accounts, with progress updates you can actually read." },
  { n: "03", title: "Hand off", body: "You get a walkthrough video, written docs and a check-in after launch, so the system keeps running after I step back." },
];

/** Titles shown in the home page "Automations I've built" list */
export const featuredTitles = ["AI Customer Support Assistant", "Support Agent with a Knowledge Base", "Multi-Client Lead Follow-Up System", "Asana Lead Engagement Workflow"];

export const filters = ["All", "AI & Automation", "Zapier", "Funnels", "CRM", "Content", "Home services", "Real estate", "Fitness & wellness", "Fintech", "Consulting"];

const funnel = (who: string, goal: string, extra: string) => ({
  problem: 'Visitors from ads and referrals had no clear path to ' + goal + ', so interested ' + who + ' dropped off before ever talking to the team.',
  features: ['Conversion-focused landing page', 'Lead capture form', 'Calendar booking', 'Automated reminders'],
  overview: 'A GoHighLevel funnel built for ' + who + ' that takes a visitor from first click to ' + goal + ', with every lead captured in the CRM and followed up automatically.',
  steps: [
    { t: 'Landing page', p: ['Headline and offer written for ' + who, 'Proof, FAQs and one clear call to action', 'Mobile-first layout for ad traffic'] },
    { t: 'Lead capture', p: ['Short form that creates or updates the contact', 'Tags the lead by source and interest', extra] },
    { t: 'Booking', p: ['Embedded GoHighLevel calendar', 'Confirmation page with next steps', 'Opportunity created in the pipeline'] },
    { t: 'Follow-up & reminders', p: ['Email and SMS confirmation', 'Reminder sequence to reduce no-shows', 'Nurture for leads who don’t book'] }
  ],
  value: ['Every visitor has one clear next step', 'Leads land in the CRM automatically', 'Fewer no-shows with automated reminders', 'Easy to reuse for new campaigns']
    });
export const projects: Project[] = [
  { type: D, cats: ['AI & Automation'], title: 'AI Customer Support Assistant', body: 'Reads incoming support emails, sorts them by category and priority, logs each one, and drafts a reply for review.', tools: 'Make · Gmail · Gemini · Sheets', toolList: ['Make', 'Gmail', 'Google Gemini', 'JSON', 'Google Sheets'], img: '/images/make/ai-customer-support.jpg', alt: 'Make scenario: Gmail watch emails, Google Gemini generate a response, parse JSON, Google Sheets add a row and Gmail create a draft',
    stats: [{ value: '8 hrs/wk', label: 'Est. time saved' }, { value: '10 fields', label: 'Sample result: pulled from every email by AI' }],
    problem: 'Support emails piled up in one inbox and every message had to be read, sorted and answered by hand.',
    features: ['Inbox monitoring', 'AI categorization & priority', 'Ticket log in Sheets', 'Reply drafts for review'],
    overview: 'A Make scenario that watches the support inbox, uses Gemini to understand each email, logs it as a ticket, and prepares a reply draft so the team only reviews and sends.',
    steps: [
      { t: 'New email trigger', p: ['Watches the support inbox in Gmail', 'Pulls sender, subject and message body'] },
      { t: 'AI triage with Gemini', p: ['Classifies the request (billing, technical, general and more)', 'Scores priority', 'Writes a one-line summary'] },
      { t: 'Parse the result', p: ['The JSON module turns Gemini\u2019s answer into separate fields'] },
      { t: 'Ticket logging', p: ['Adds a row to Google Sheets with category, priority, summary and time', 'Creates a searchable history of every request'] },
      { t: 'Reply draft', p: ['Gemini drafts a reply in the brand’s tone', 'Saved as a Gmail draft for a human to review and send'] }
    ],
    value: ['Faster first responses', 'No email gets lost', 'Team reviews instead of writing from scratch', 'Clear log of every request'] },
  { type: D, cats: ['AI & Automation'], title: 'Support Agent with a Knowledge Base', body: 'An AI agent that answers customer questions using a Google Doc as its knowledge base.', tools: 'n8n · Google Docs · Messenger', toolList: ['n8n', 'Webhooks', 'Google Docs', 'AI agent', 'Google Gemini', 'Simple Memory', 'Facebook Messenger'], img: '/images/n8n/support-agent.jpg', alt: 'n8n workflow: webhook, filter, Google Docs knowledge base, AI agent with Gemini and memory, reply sent to Messenger by HTTP request',
    stats: [{ value: '10 hrs/wk', label: 'Est. time saved' }, { value: '24/7', label: 'Sample result: answers from your own docs' }],
    problem: 'The same customer questions came in every day, and answers depended on who happened to be online.',
    features: ['Messenger chat trigger', 'Google Doc knowledge base', 'Grounded AI answers', 'Handoff when unsure'],
    overview: 'An n8n AI agent that answers customer messages using only a Google Doc as its source of truth, so answers stay accurate and the business updates them by editing one document.',
    steps: [
      { t: 'Message trigger', p: ['Receives new Facebook Messenger messages by webhook', 'Keeps the conversation context'] },
      { t: 'Knowledge lookup', p: ['Reads the Google Doc knowledge base', 'Finds the sections relevant to the question'] },
      { t: 'AI answer', p: ['Answers only from the knowledge base', 'Says so and flags a human when the answer isn’t there'] },
      { t: 'Reply', p: ['Sends the answer back in Messenger', 'Logs the conversation for review'] }
    ],
    value: ['Instant answers, even after hours', 'Consistent, accurate replies', 'Update answers by editing one doc', 'Team handles only what needs a human'] },
  { type: D, cats: ['AI & Automation', 'CRM'], title: 'Multi-Client Lead Follow-Up System', body: 'Handles everything after a lead fills in a form: client lookup, duplicate check, team alert and the first follow-up email.', tools: 'Make · Sheets · Slack · SendGrid / Gmail', toolList: ['Make', 'Webhooks', 'Google Sheets', 'Data store', 'Router', 'Slack', 'SendGrid', 'Gmail'], img: '/images/make/lead-intake.jpg', alt: 'Make scenario: webhook, Google Sheets client lookup, data store duplicate check, then a router to update or add the lead, Slack alert and SendGrid email', img2: '/images/make/lead-intake-gmail.jpg', alt2: 'The same Make scenario with Gmail sending the follow-up email instead of SendGrid', tag1: 'SendGrid version', tag2: 'Gmail version', label2: 'Gmail version of the same scenario',
    stats: [{ value: '6 hrs/wk', label: 'Est. time saved' }, { value: '1 build', label: 'Sample result: serves every client account' }],
    problem: 'Each client account needed its own follow-up build, so adding a new client meant rebuilding the same workflow again.',
    features: ['Client lookup by client_id', 'Duplicate check', 'Slack team alert', 'First follow-up email'],
    overview: 'One reusable, client_id-driven workflow that handles every lead after a form is submitted, for any number of client accounts.',
    steps: [
      { t: 'Form submitted', p: ['Webhook receives the lead with a client_id', 'Normalizes name, email and phone'] },
      { t: 'Client lookup', p: ['Finds the client’s settings in Google Sheets', 'Loads their team channel, sender and email copy'] },
      { t: 'Duplicate check', p: ['Looks the lead up in a Make data store', 'A router sends duplicates to update the existing record', 'New leads are added as a new record'] },
      { t: 'Alert & follow-up', p: ['Posts the lead to the client’s Slack channel', 'Sends the first follow-up email through SendGrid or Gmail'] }
    ],
    value: ['New clients go live by adding a row', 'No duplicate leads', 'Every lead gets a fast first touch', 'One build to maintain instead of many'] },
  { type: D, cats: ['AI & Automation', 'Content'], title: 'Short-Form Video Pipeline', body: 'Generates a video idea, creates the clip with AI, and publishes it to YouTube Shorts and Facebook Reels on a schedule.', tools: 'n8n · Gemini · Magic Hour', toolList: ['n8n', 'Schedule Trigger', 'Google Gemini', 'Basic LLM Chain', 'Magic Hour API', 'YouTube', 'Facebook Graph API'], img: '/images/n8n/shorts-reels.jpg', alt: 'n8n workflow: schedule trigger, Gemini LLM chain with structured output, Magic Hour video generation with a wait-and-check loop, then upload to YouTube and Facebook',
    stats: [{ value: '5 hrs/wk', label: 'Est. time saved' }, { value: '2 platforms', label: 'Sample result: Shorts and Reels from one run' }],
    problem: 'Posting short-form video consistently took hours of ideation, editing and uploading every week.',
    features: ['Scheduled runs', 'AI ideas & scripts', 'AI video generation', 'Auto-publishing'],
    overview: 'An n8n pipeline that turns a schedule into published short-form videos: Gemini writes the idea and script, Magic Hour generates the clip, and the workflow posts it to YouTube Shorts and Facebook Reels.',
    steps: [
      { t: 'Schedule trigger', p: ['Runs on a set posting schedule', 'Picks the topic or theme for the day'] },
      { t: 'Idea & script', p: ['Gemini writes the hook, script and caption', 'Adds hashtags and a title'] },
      { t: 'Video generation', p: ['Sends the prompt to the Magic Hour API', 'Waits for the clip and downloads it'] },
      { t: 'Publishing', p: ['Uploads to YouTube Shorts and Facebook Reels', 'Logs what was posted and when'] }
    ],
    value: ['Channels stay active without daily effort', 'Consistent posting schedule', 'Ideas never run dry', 'Hours of editing saved'] },
  { type: D, cats: ['AI & Automation', 'CRM'], title: 'Asana × Xero Bank Transaction Sync', body: 'Completing a task in Asana pulls the matching bank transactions from Xero, logs every line to Google Sheets and attaches a summary back on the task. 11 modules.', tools: 'Make · Asana · Xero · Sheets', toolList: ['Make', 'Asana', 'Xero API', 'Google Sheets', 'Router', 'Iterator', 'Text aggregator'], img: '/images/make/asana-xero.jpg', alt: 'Make scenario connecting Asana, Xero and Google Sheets through a router with two routes',
    stats: [{ value: '5 hrs/wk', label: 'Est. time saved' }, { value: '15 min', label: 'Sample result: Xero data on the task within' }],
    problem: 'Each time a bookkeeping task was finished, someone had to log in to Xero, export the bank transactions, paste them into a sheet and attach the file to the task by hand.',
    features: ['Asana completed-task trigger', 'Xero API call for bank transactions', 'Router with two routes', 'Auto-attached summary on the task'],
    overview: 'A Make scenario that checks Asana every 15 minutes. When a task is marked complete, it calls the Xero API for the related bank transactions, then splits into two routes: one logs every transaction to Google Sheets, the other builds a summary and uploads it to the Asana task before clearing the sheet for the next run.',
    steps: [
      { t: 'Asana task completed', p: ['Watches for completed tasks every 15 minutes'] },
      { t: 'Pull from Xero', p: ['Calls the Xero API (GET BankTransactions) with a filter', 'Sends the result to a router'] },
      { t: 'Route 1: log each transaction', p: ['An iterator splits the transactions one by one', 'Adds each one as a row in Google Sheets'] },
      { t: 'Route 2: build the summary', p: ['Waits one minute so every row is written', 'Reads the range back from Google Sheets', 'A text aggregator turns the rows into one file'] },
      { t: 'Attach and reset', p: ['Uploads the file to the Asana task as an attachment', 'Clears the sheet range, ready for the next task'] }
    ],
    value: ['No manual Xero exports', 'Every transaction logged in one place', 'The finance file lands right on the task', 'Runs on its own, every 15 minutes'] },
  { type: D, cats: ['AI & Automation', 'Content'], title: 'Auto-Sort Gmail Attachments to Drive', body: 'New email attachments are read by AI, given a clear file name, saved to Google Drive, logged in Sheets and confirmed by email. 9 modules.', tools: 'Make · Gmail · Gemini · Drive', toolList: ['Make', 'Gmail', 'Google Gemini', 'Google Drive', 'Google Sheets'], img: '/images/make/gmail-drive.jpg', alt: 'Make scenario: Gmail watch emails, list attachments, two Gemini steps, Google Drive upload, Google Sheets row and a Gmail confirmation',
    stats: [{ value: '3 hrs/wk', label: 'Est. time saved' }, { value: '0', label: 'Sample result: files left named scan_001.pdf' }],
    problem: 'Invoices, receipts and documents arrived as email attachments with names like scan_001.pdf, and someone had to download, rename and file each one by hand.',
    features: ['Gmail trigger every 15 minutes', 'AI reads each attachment', 'AI-generated file names', 'Drive upload, Sheets log and email confirmation'],
    overview: 'A Make scenario that checks Gmail every 15 minutes. Each attachment is sent to Gemini, which reads the file and writes a clear, consistent name for it. The renamed file is saved to Google Drive, logged in Google Sheets and confirmed with an email.',
    steps: [
      { t: 'New email', p: ['Watches Gmail every 15 minutes', 'Lists the attachments and media in each email'] },
      { t: 'AI reads the file', p: ['Uploads each attachment to Gemini for analysis'] },
      { t: 'AI names the file', p: ['Gemini writes a clear, consistent file name from what is in the document'] },
      { t: 'Save and log', p: ['Uploads the renamed file to Google Drive', 'Adds a row to Google Sheets as a record'] },
      { t: 'Confirm', p: ['Sends an email confirming the file was saved'] }
    ],
    value: ['No more downloading and renaming by hand', 'Every file named the same way, easy to search', 'A running log of everything filed', 'Works on its own around the clock'] },
  { type: D, cats: ['AI & Automation'], title: 'AI Invoice Processing & Approval', body: 'Invoices dropped into a Drive folder are read by AI, turned into clean data, logged in Sheets and sent to Slack for approval. 7 modules.', tools: 'Make · Drive · PDF.co · OpenAI', toolList: ['Make', 'Google Drive', 'PDF.co', 'OpenAI', 'JSON', 'Google Sheets', 'Slack'], img: '/images/make/invoice.jpg', alt: 'Make scenario: Google Drive watch folder and download, PDF.co convert, OpenAI completion, parse JSON, Google Sheets and Slack',
    stats: [{ value: '6 hrs/wk', label: 'Est. time saved' }, { value: '0', label: 'Sample result: invoices typed in by hand' }],
    problem: 'Every invoice PDF had to be opened, read and typed into a spreadsheet, then chased through email or chat for approval.',
    features: ['Drive folder trigger every 15 minutes', 'PDF to text with PDF.co', 'OpenAI pulls out invoice fields', 'Slack approval message'],
    overview: 'A Make scenario that watches a Google Drive folder. Each new invoice is downloaded and converted from PDF, then OpenAI reads it and returns the vendor, invoice number, dates, line items and total as JSON. The data is logged to Google Sheets and posted to Slack so the right person can approve it.',
    steps: [
      { t: 'New invoice', p: ['Watches a Google Drive folder every 15 minutes', 'Downloads each new file'] },
      { t: 'Read the PDF', p: ['PDF.co converts the invoice into text'] },
      { t: 'AI extracts the data', p: ['OpenAI pulls out vendor, invoice number, dates, line items and total', 'The JSON module parses the answer into fields'] },
      { t: 'Log and approve', p: ['Writes the invoice to Google Sheets through the API', 'Posts a summary to Slack for approval'] }
    ],
    value: ['No more manual data entry', 'Every invoice logged in one sheet', 'Approvals happen in Slack, not lost in email', 'Runs on its own every 15 minutes'] },
  { type: D, cats: ['AI & Automation'], title: 'AI Job Scraper + Resume Optimizer', body: 'Type a job search in Slack and an AI agent finds matching jobs, tailors a copy of the resume for each one, drafts the application email and posts the results back. 30+ nodes.', tools: 'n8n · Slack · JSearch · OpenRouter', toolList: ['n8n', 'Slack', 'JSearch API', 'Google Gemini', 'OpenRouter', 'AI agent', 'Google Docs', 'Google Drive', 'Gmail'], img: '/images/n8n/job-scraper.jpg', alt: 'n8n workflow: Slack webhook, Gemini query check, JSearch job search, loop over jobs, AI agent tailoring the resume in Google Docs, Gmail draft and Slack post',
    stats: [{ value: '10 hrs/wk', label: 'Est. time saved' }, { value: '1 resume', label: 'Sample result: tailored per job, not one for all' }],
    problem: 'Job hunting meant searching boards by hand, then rewriting the same resume and cover email for every role.',
    features: ['Slack command trigger', 'AI checks the search query', 'Job search through the JSearch API', 'AI agent tailors a resume per job'],
    overview: 'An n8n workflow started from Slack. AI checks that the search makes sense, then it pulls matching jobs from the JSearch API and loops over them. For each job an AI agent reads the base resume, writes tailored content, saves a copy in Google Drive, drafts the application email in Gmail and posts the details to a Slack jobs channel.',
    steps: [
      { t: 'Search from Slack', p: ['A Slack command sends the search to an n8n webhook', 'The webhook replies right away so Slack does not time out'] },
      { t: 'Check the query', p: ['Gemini decides if the search is valid', 'Invalid searches get a Slack message back'] },
      { t: 'Find jobs', p: ['Posts a "searching" message in Slack', 'Gets jobs from the JSearch API, splits and limits the results'] },
      { t: 'Tailor the resume', p: ['Reads the base resume from Google Docs', 'An AI agent (OpenRouter) writes job-specific content with a structured output', 'Copies the resume in Drive and updates the new document'] },
      { t: 'Apply and report', p: ['Creates a Gmail draft for each application', 'Posts the job details to the Slack jobs channel'] }
    ],
    value: ['Hours of searching done in one command', 'A resume tailored to every job', 'Application emails ready to send', 'Everything lands in one Slack channel'] },
  { type: D, cats: ['AI & Automation'], title: 'Riley: AI Voice Appointment Setter', body: 'A voice AI agent named Riley that answers calls, checks the calendar and books, reschedules or cancels appointments in real time, with every call logged. 5 n8n flows.', tools: 'Vapi · n8n · Google Calendar · Airtable', toolList: ['Vapi', 'n8n', 'Webhooks', 'Google Calendar', 'Airtable', 'Voice AI'], img: '/images/n8n/riley-appointment-setter.jpg', alt: 'n8n workflow for the Riley appointment setter with five sections: get slots, book slots, update slots, cancel slots and call results',
    stats: [{ value: '12 hrs/wk', label: 'Est. time saved' }, { value: '24/7', label: 'Sample result: calls answered and booked' }],
    problem: 'Missed calls meant missed bookings, and every reschedule or cancellation took a phone call and a manual calendar change.',
    features: ['Vapi voice assistant (Riley)', 'Live calendar availability', 'Book, reschedule and cancel by voice', 'Every call logged in Airtable'],
    overview: 'Riley is a Vapi voice assistant connected to n8n through tools. While talking to a caller, Riley asks n8n for open times, books the slot, or moves and cancels an existing appointment. Google Calendar holds the schedule, Airtable keeps the records, and a final flow saves each call result.',
    steps: [
      { t: 'Check availability', p: ['Riley calls the getslots tool during the call', 'n8n checks Google Calendar and replies with open times'] },
      { t: 'Book', p: ['Riley calls bookslots with the caller’s details', 'n8n creates the calendar event, replies to Riley and logs the booking in Airtable'] },
      { t: 'Reschedule', p: ['Finds the original appointment in Airtable', 'Checks the new time, moves the event and updates the record'] },
      { t: 'Cancel', p: ['Finds the appointment and deletes the calendar event', 'Marks the record as cancelled in Airtable'] },
      { t: 'Call results', p: ['When the call ends, Vapi sends the end-of-call report', 'n8n saves the call details to Airtable'] }
    ],
    value: ['No missed calls or bookings after hours', 'Callers book without waiting for a person', 'Calendar and records always match', 'A full log of every call'] },
  { type: D, cats: ['AI & Automation'], title: 'RAG Knowledge Base Agent', body: 'An AI chat agent that answers from a Google Drive folder. New, changed and deleted files sync to a Supabase vector store on their own, so answers always match the latest documents.', tools: 'n8n · Supabase · OpenAI · Drive', toolList: ['n8n', 'Google Drive', 'Supabase Vector Store', 'Google Vertex Embeddings', 'OpenAI', 'AI agent', 'Chat Trigger'], img: '/images/n8n/rag-agent.jpg', alt: 'n8n workflow: Google Drive file created, updated and deleted triggers keep a Supabase vector store in sync, and a chat AI agent with OpenAI searches it as a tool',
    stats: [{ value: '10 hrs/wk', label: 'Est. time saved' }, { value: '3 triggers', label: 'Sample result: add, update and delete stay in sync' }],
    problem: 'Support answers lived in documents that kept changing, and a chatbot trained once would soon answer from outdated files.',
    features: ['Google Drive folder as the knowledge base', 'Auto-sync on create, update and delete', 'Supabase vector store with Vertex embeddings', 'OpenAI agent that searches before it answers'],
    overview: 'A retrieval-augmented generation (RAG) agent in n8n. A Google Drive folder is the single source of truth: when a file is added, changed or removed, the workflow updates a Supabase vector store to match. A chat-triggered AI agent with an OpenAI model searches that store as a tool, so every answer comes from the current documents.',
    steps: [
      { t: 'File added in Drive', p: ['Watches a Google Drive folder for new files', 'Downloads each new file'] },
      { t: 'Embed and store', p: ['The Default Data Loader reads the document', 'Google Vertex embeddings turn it into vectors', 'Saves the chunks in a Supabase vector store'] },
      { t: 'File updated', p: ['Deletes the old rows for that file in Supabase', 'Downloads the new version and embeds it again'] },
      { t: 'File deleted', p: ['Removes every row for that file, so the agent never answers from old documents'] },
      { t: 'Customer chats', p: ['A chat trigger starts the AI Agent with an OpenAI chat model', 'The agent searches the Supabase vector store as a tool before it answers'] }
    ],
    value: ['Answers grounded in your own documents', 'Knowledge base updates itself when files change', 'No outdated answers after a file is deleted', 'Easy for the team: just edit files in Drive'] },
  { type: Z, cats: ['Zapier', 'CRM'], title: 'Asana Lead Engagement Workflow', body: 'One Asana status change routes each lead down one of five paths, with folders, timed follow-ups and AI-written emails. 24 steps.', tools: 'Asana · Gmail · Drive · AI', toolList: ['Zapier', 'Asana', 'Gmail', 'Google Drive', 'AI by Zapier', 'Paths', 'Delay', 'Filter'], img: '/images/zaps/asana-lead-engagement.png', alt: 'Zapier editor showing the Asana Lead Engagement Workflow split into five paths',
    stats: [{ value: '7 hrs/wk', label: 'Est. time saved' }, { value: '5 paths', label: 'Sample result: one per Asana status' }],
    problem: 'Leads sat in Asana while the team remembered (or forgot) to send the next email for each stage.',
    features: ['Asana status trigger', 'Five stage-based paths', 'Timed follow-ups with filters', 'AI-written emails'],
    overview: 'A 24-step Zap where updating a lead’s task in Asana decides what happens next. Each status runs its own path, from setting up project folders to quote follow-ups and welcome emails.',
    steps: [
      { t: 'Asana task updated', p: ['Fires when a lead’s task changes', 'Splits into paths by status'] },
      { t: 'Ready to Start', p: ['Creates the client folder in Google Drive', 'Creates the "Social Media Content" task in Asana'] },
      { t: 'No Response & Quoted', p: ['Sends a follow-up (or quote follow-up) email', 'Waits with a delay, then checks for a reply', 'Sends a second follow-up only if there’s still no answer'] },
      { t: 'Approved', p: ['Finds the right PDF in Google Drive', 'AI writes a personal welcome email', 'Sends it with the attachment'] },
      { t: 'Paid and Closed', p: ['AI drafts the closing message', 'Sends the final email automatically'] }
    ],
    value: ['No lead forgotten between stages', 'Follow-ups stop the moment a lead replies', 'Onboarding starts the second a deal is approved', 'The team just updates Asana'] },
  { type: Z, cats: ['Zapier', 'AI & Automation'], title: 'Automated Lead Enrichment', body: 'New form submissions get enriched through Apollo, sorted by priority, logged to Sheets, flagged to sales in Slack and answered with an AI draft. 12 steps.', tools: 'Youform · Apollo · Slack · Sheets', toolList: ['Zapier', 'Youform', 'Apollo', 'Google Sheets', 'Slack', 'Gmail', 'AI by Zapier'], img: '/images/zaps/lead-enrichment.png', alt: 'Zapier editor showing the Automated Leads Enrichment Workflow',
    stats: [{ value: '6 hrs/wk', label: 'Est. time saved' }, { value: '< 2 min', label: 'Sample result: form to enriched lead in Slack' }],
    problem: 'Sales spent time researching every form lead before knowing whether it was worth a call.',
    features: ['Form submission trigger', 'Apollo enrichment', 'Priority routing', 'AI email drafts'],
    overview: 'A 12-step Zap that enriches every new form lead with company data from Apollo, decides how hot it is, and gets the right message to the lead and the sales team in minutes.',
    steps: [
      { t: 'New submission', p: ['Fires on each new Youform submission', 'Formatter extracts the company URL'] },
      { t: 'Enrichment', p: ['Sends the domain to Apollo by webhook', 'Returns company size, industry and contact details'] },
      { t: 'High-priority path', p: ['Saves the lead to a Google Sheet', 'Alerts the sales team in Slack', 'AI drafts a personal email and Gmail sends it'] },
      { t: 'Standard path', p: ['AI drafts an email for the client', 'Gmail notifies the sales team'] }
    ],
    value: ['Sales sees hot leads first', 'No manual research before outreach', 'Faster personal replies', 'Every lead logged with full context'] },
  { type: Z, cats: ['Zapier', 'Content'], title: 'AI Content Repurposing', body: 'Drop a file into a Drive folder and AI pulls out the key content, loops through each idea and publishes posts to Facebook Pages. 10 steps.', tools: 'Drive · Zapier AI · Facebook', toolList: ['Zapier', 'Google Drive', 'AI by Zapier', 'Looping', 'Paths', 'Facebook Pages'], img: '/images/zaps/ai-content-repurposing.png', alt: 'Zapier editor showing the AI Content Repurposing workflow',
    stats: [{ value: '4 hrs/wk', label: 'Est. time saved' }, { value: '1 file', label: 'Sample result: becomes several Facebook posts' }],
    problem: 'Long-form content sat unused because turning it into social posts took too long.',
    features: ['Drive folder trigger', 'AI content extraction', 'Looping over ideas', 'Facebook Page posting'],
    overview: 'A 10-step Zap that turns any document dropped into a Drive folder into a series of ready-to-publish Facebook posts.',
    steps: [
      { t: 'New file in folder', p: ['Checks the Drive folder every 15 minutes', 'Filter skips files that aren’t ready'] },
      { t: 'AI extraction', p: ['AI pulls the key content from the file or URL', 'A second AI step writes individual post ideas'] },
      { t: 'Loop & route', p: ['Looping runs once per idea', 'Paths send each post to the right Page'] },
      { t: 'Publish', p: ['Creates the post on Facebook Pages', 'One upload becomes many posts'] }
    ],
    value: ['One document becomes a week of posts', 'Pages stay active with no copy-paste', 'Content gets a second life', 'Hands-off once the file is dropped'] },
  { type: Z, cats: ['Zapier', 'CRM'], title: 'Apollo → GoHighLevel Sync', body: 'Every new Apollo contact is posted straight into GoHighLevel by webhook, so prospecting lists land in the CRM without a CSV export.', tools: 'Apollo · Webhooks · GHL', toolList: ['Zapier', 'Apollo', 'Webhooks by Zapier', 'GoHighLevel'], img: '/images/zaps/apollo-ghl-sync.png', alt: 'Zapier editor showing an Apollo new contact trigger posting to a webhook',
    stats: [{ value: '2 hrs/wk', label: 'Est. time saved' }, { value: '0', label: 'Sample result: CSV exports needed' }],
    problem: 'Prospects found in Apollo had to be exported and imported into GoHighLevel by hand.',
    features: ['Apollo new contact trigger', 'Webhook POST', 'GHL inbound workflow', 'Zero CSV exports'],
    overview: 'A lean 2-step Zap that pushes every new Apollo contact into GoHighLevel the moment it’s added, ready for outreach workflows.',
    steps: [
      { t: 'New contact in Apollo', p: ['Fires when a contact is added or saved', 'Captures name, email, company and title'] },
      { t: 'POST to GoHighLevel', p: ['Webhooks by Zapier sends the data to a GHL inbound webhook', 'GHL creates or updates the contact and starts the outreach workflow'] }
    ],
    value: ['Prospecting and CRM always in sync', 'No more CSV imports', 'Outreach starts right away', 'Simple to maintain'] },
  { type: F, cats: ['Funnels', 'Home services'], title: 'Booking Funnel for a Home Services Business', body: 'A booking funnel that guides visitors from landing page to scheduled appointment.', tools: 'GoHighLevel', toolList: ['GoHighLevel', 'Funnels', 'Calendars', 'Workflows'], img: '/images/funnels/funnel-home-services.jpg', stats: [{ value: '6 hrs/wk', label: 'Est. time saved' }, { value: '< 1 min', label: 'Sample result: request to routed lead + reply' }], alt: 'Clean Pro Fix home services funnel landing page', img2: '/images/workflows/workflow-home-services.jpg', alt2: 'GoHighLevel workflow builder: Form submitted, then routes each lead by service type with tags, an opportunity and follow-up emails', flow: '01 Cleanpro: new lead service request', ...funnel('homeowners', 'a booked service appointment', 'Collects service type and address') },
  { type: F, cats: ['Funnels', 'Real estate'], title: 'Booking Funnel for a Real Estate Company', body: 'A booking funnel built for real estate leads to schedule calls and viewings.', tools: 'GoHighLevel', toolList: ['GoHighLevel', 'Funnels', 'Calendars', 'Workflows'], img: '/images/funnels/funnel-real-estate.jpg', stats: [{ value: '5 hrs/wk', label: 'Est. time saved' }, { value: '3 paths', label: 'Sample result: buyers, sellers, investors auto-sorted' }], alt: 'Harmony Crest real estate booking funnel landing page', img2: '/images/workflows/workflow-real-estate.jpg', alt2: 'GoHighLevel workflow builder: Form answers split buyer, seller and investor leads, each tagged, added to the pipeline and emailed', flow: 'Harmony New Leads', ...funnel('buyers and sellers', 'a scheduled call or viewing', 'Asks budget, area and timeline') },
  { type: F, cats: ['Funnels', 'Fitness & wellness'], title: 'Lead Funnel for a Pilates Studio', body: 'A lead capture funnel designed to bring new members through the studio’s door.', tools: 'GoHighLevel', toolList: ['GoHighLevel', 'Funnels', 'Calendars', 'Workflows'], img: '/images/funnels/funnel-pilates.jpg', stats: [{ value: '3 hrs/wk', label: 'Est. time saved' }, { value: 'Instant', label: 'Sample result: free guide sent on opt-in' }], alt: 'Livetofit Pilates lead funnel offering a free Pilates guide', img2: '/images/workflows/workflow-pilates.jpg', alt2: 'GoHighLevel workflow builder: form submitted, tag and New Lead opportunity, welcome email, wait, first class email, wait, move to Nurture', flow: 'Pilates - New Lead Follow-Up', ...funnel('new members', 'a first class booked', 'Captures class preference and experience level') },
  { type: F, cats: ['Funnels', 'Fintech'], title: 'Hybrid SaaS Funnel for a Fintech Company', body: 'A hybrid funnel that combines sign-ups and demo bookings for a software product.', tools: 'GoHighLevel', toolList: ['GoHighLevel', 'Funnels', 'Calendars', 'Workflows'], img: '/images/funnels/funnel-fintech-saas.jpg', stats: [{ value: '8 hrs/wk', label: 'Est. time saved' }, { value: '5 roles', label: 'Sample result: sign-ups tagged by role and plan' }], alt: 'Arkynox fintech SaaS funnel landing page', img2: '/images/workflows/workflow-fintech-saas.jpg', alt2: 'GoHighLevel workflow builder: Sorts sign-ups by role and plan, tags them, updates the pipeline and sends the matching welcome email', flow: 'Arkynox new lead', ...funnel('software buyers', 'a sign-up or booked demo', 'Routes self-serve sign-ups and demo requests separately') },
  { type: F, cats: ['Funnels', 'Consulting'], title: 'Sales Funnel for a Financial Consulting Firm', body: 'A sales funnel that presents the firm’s offer and moves prospects toward a consultation.', tools: 'GoHighLevel', toolList: ['GoHighLevel', 'Funnels', 'Calendars', 'Workflows'], img: '/images/funnels/funnel-financial-consulting.jpg', stats: [{ value: '4 hrs/wk', label: 'Est. time saved' }, { value: '3 tiers', label: 'Sample result: orders routed by ticket type' }], alt: 'Elevate Finance Co. financial consulting sales funnel landing page', img2: '/images/workflows/workflow-financial-consulting.jpg', alt2: 'GoHighLevel workflow builder: Routes each funnel order by ticket type (Early Bird, Standard, VIP) with tags, contact fields and pipeline updates', flow: 'Product Purchase Routing', ...funnel('prospective clients', 'a booked consultation', 'Qualifies by service need and budget') }
];

export const defaultStats = [
  { value: "[X] hrs/wk", label: "Time saved" },
  { value: "[ADD]", label: "Key result" },
];
