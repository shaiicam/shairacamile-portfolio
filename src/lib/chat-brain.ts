// @ts-nocheck
// Guided chat logic, shared with the design canvas. Plain JS kept as-is so both stay identical.
// Guided chat brain for Camile's portfolio. Plain JS so the canvas and the site share one logic.
// chatStep(st, text, chip) -> { st, out: [messages] }. Messages: { text, svc?, link?, booked? }.
export const CHAT_KEYS = [
  ['automat', 'repetit', 'manual', 'task', 'copy', 'paste', 'spreadsheet', 'sheet', 'zapier', 'make', 'n8n', 'integrat', 'connect', 'sync', 'report', 'data entry', 'workflow', 'by hand'],
  ['ai', 'agent', 'bot', 'chatbot', 'voice', 'call', 'phone', 'answer', 'repl', 'respond', 'after hours', 'after-hours', 'night', 'weekend', 'receptionist', 'dm', 'sms', 'inquir', 'question', 'miss'],
  ['crm', 'pipeline', 'lead', 'follow', 'nurture', 'hubspot', 'highlevel', 'gohighlevel', 'ghl', 'contact', 'sales', 'deal', 'prospect', 'track', 'organi'],
  ['funnel', 'website', 'web design', 'web page', 'webpage', 'landing', 'page', 'site', 'ads', 'opt-in', 'optin', 'convert', 'conversion', 'email', 'newsletter', 'traffic', 'more leads'],
  ['book', 'calendar', 'appointment', 'schedul', 'no-show', 'no show', 'noshow', 'remind', 'payment', 'invoice', 'paid', 'stripe', 'deposit', 'late'],
  ['onboard', 'new client', 'welcome', 'contract', 'intake', 'kickoff', 'kick-off', 'folder', 'asana', 'clickup', 'handoff', 'signed', 'setup']
];
export const CHAT_BIZ = ['Coaching or consulting', 'Agency', 'Clinic or wellness', 'Real estate', 'Local service business', 'Something else'];
export const CHAT_NEEDS = [
  { label: 'Replying to leads fast enough', svc: 1 },
  { label: 'Copy-pasting between apps', svc: 0 },
  { label: 'Keeping track of leads & follow-ups', svc: 2 },
  { label: 'No-shows & chasing payments', svc: 4 },
  { label: 'Onboarding new clients', svc: 5 },
  { label: 'Getting more leads from my site', svc: 3 }
];
export const CHAT_FOLLOW = [
  { q: 'Which task eats the most hours each week?', chips: ['Data entry between apps', 'Reports and updates', 'Sending the same emails'],
    a: "That's a classic. A workflow can move the data and notify the right person on its own, so your team only steps in when it matters." },
  { q: 'Roughly how many inquiries do you get each week?', chips: ['Under 20', '20 to 100', '100+'],
    a: 'At that volume, an AI agent that replies in seconds, qualifies and books the good leads pays off fast, because the first business to reply usually wins the client.' },
  { q: 'Where do your leads live right now?', chips: ['Spreadsheets', 'A CRM we barely use', 'Scattered across inboxes'],
    a: "Very common. I'd set up one clean pipeline where every lead lands, gets tagged and is followed up automatically, so nothing slips through." },
  { q: 'Where do most of your leads come from?', chips: ['Ads', 'Social media', 'Referrals'],
    a: "Then a focused funnel with automatic follow-up is the play: a page built to convert, then email and SMS nurturing until they're ready to book." },
  { q: 'What hurts more right now?', chips: ['No-shows', 'Back-and-forth scheduling', 'Chasing payments'],
    a: 'Very fixable: self-booking, automatic email and SMS reminders, and payment links or deposits at booking cut most of it.' },
  { q: 'How many new clients do you onboard a month?', chips: ['1 to 5', '5 to 20', '20+'],
    a: 'At that pace, a system that sends the contract, invoice, welcome email and project setup the moment they sign saves hours per client.' }
];
export const CHAT_TOOLS = ['GoHighLevel', 'HubSpot', 'Zapier or Make', 'Google Sheets', 'Nothing yet'];
export const CHAT_TIMES = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
export const CHAT_OFFER_CHIPS = ['Book it for me', "I'll book it myself", 'I have a question first'];
export const CHAT_OFFER = "Want to map this out together on a free 30-minute call? You'll leave with a clear plan and quote. I can book it for you right here, or you can pick a time yourself.";

export function chatKeyHit(text, k) {
  const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(k.length <= 3 ? '\\b' + esc + '\\b' : '\\b' + esc).test(text);
}
export function chatMatch(raw) {
  const t = ' ' + raw.toLowerCase() + ' ';
  const scores = CHAT_KEYS.map((keys) => keys.reduce((n, k) => n + (chatKeyHit(t, k) ? 1 : 0), 0));
  let best = -1, bestN = 0;
  scores.forEach((n, i) => { if (n > bestN) { bestN = n; best = i; } });
  return best;
}
export function chatDays(now) {
  const out = [], d = new Date(now.getTime());
  const W = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  while (out.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(W[d.getDay()] + ', ' + M[d.getMonth()] + ' ' + d.getDate());
  }
  return out;
}
export function chatStart() {
  return { st: { stage: 'biz' }, out: [
    { text: "Hi, I'm Camile! A couple of quick questions and I'll point you to the right system." },
    { text: 'First, what kind of business do you run?' }
  ] };
}
// What the bot asks again after a side answer, so the conversation keeps moving.
export function chatPrompt(st) {
  const s = st.stage;
  if (s === 'biz') return { text: 'So, what kind of business do you run?' };
  if (s === 'need') return { text: "What's taking up most of your team's time right now?" };
  if (s === 'follow') return { text: CHAT_FOLLOW[st.svc].q };
  if (s === 'tools') return { text: 'Which tools do you use today?' };
  if (s === 'name') return { text: "What's your name?" };
  if (s === 'email') return { text: "What's the best email for the invite?" };
  if (s === 'day') return { text: 'Which day works best?' };
  if (s === 'time') return { text: 'And what time? (Philippine time, GMT+8)' };
  if (s === 'confirm') return { text: 'Shall I confirm it?' };
  if (s === 'rs_kind') return { text: 'Would you like to move it to a new time, or cancel it?' };
  if (s === 'rs_cancel') return { text: 'Shall I find you a new time instead?' };
  if (s === 'cx_email') return { text: "What's the email you booked with?" };
  return { text: 'Anything else, or shall we get that call booked?' };
}
export function chatChips(st, now) {
  const s = st.stage;
  if (s === 'biz') return CHAT_BIZ;
  if (s === 'need') return CHAT_NEEDS.map((n) => n.label);
  if (s === 'follow') return CHAT_FOLLOW[st.svc].chips;
  if (s === 'tools') return CHAT_TOOLS;
  if (s === 'day') return chatDays(now || new Date());
  if (s === 'time') return CHAT_TIMES;
  if (s === 'confirm') return st.resched ? ['Yes, move it', 'Pick another time', "I'll book it myself"] : ['Confirm booking', 'Change the time'];
  if (s === 'rs_kind') return ['Move it to a new time', 'Cancel it'];
  if (s === 'rs_cancel') return ['Yes, find a new time', 'No, please cancel'];
  if (s === 'cx_email') return [];
  if (s === 'cancelled') return ['Book a new call', 'I have a question'];
  if (s === 'name' || s === 'email') return ["I'll book it myself"];
  if (s === 'booked') return ['I have a question'];
  return CHAT_OFFER_CHIPS;
}
export function chatPlaceholder(st) {
  return { name: 'Your name', email: 'you@company.com', cx_email: 'you@company.com' }[st.stage] || 'Type your answer…';
}
// Questions and objections, answered in Camile's voice. Checked in order; up to two answers per message.
// skip: ids that make this one redundant when they already matched.
export const CHAT_QA = [
  { id: 'free', re: /do i (have|need) to pay|is (it|this|that|the (call|consultation|consult|meeting)) free|free of charge|\b(pay|paid|payment|charge|cost|fee)\b.{0,30}\b(call|consult|consultation|meeting|session)\b|\b(call|consult|consultation|meeting|session)\b.{0,30}\b(free|paid|pay|charge|cost|fee)\b/,
    a: "No, the consultation is completely free of charge. There's nothing to pay until we sign the contract and start working together." },
  { id: 'prep', re: /prepar|get ready|ready for (the|our|my) call|bring to|before (the|our|my) call|what (should|do) i (need|have)|need to (know|have)|what happens (on|during|in)|on the call|during the call|in the call/,
    a: "Nothing formal, just three quick things: check your inbox for the confirmation and Google Meet link (look in spam too), pick the one task you'd most like to stop doing by hand, and note the tools you use today, like your CRM, forms or spreadsheets. On the call we walk through that task, I show you what it could look like running on its own, and you leave with a clear plan, timeline and quote." },
  { id: 'length', re: /how long (is|will|does) (the|our|my|a|this) (call|meeting)|length of the call/,
    a: "It's 30 minutes on Google Meet, free and with no obligation." },
  { id: 'human', re: /are you (a |an )?(real|human|person|bot|robot|ai\b)|is this (a |an )?(bot|robot|ai\b|real person|human|chatbot)|am i (talking|chatting|speaking) (to|with) (a |an )?(bot|robot|ai\b|real|human|person)|talk to (a |an )?(human|real person|person|someone)|speak (to|with) (a |an )?(human|real person|person|someone)|real person|actual person|live (agent|person|chat)/,
    a: "Honest answer: this chat is my AI assistant, set up to answer the way I would, so you can get help any time. If you'd like to talk with me in person, I can connect you during business hours, Monday to Friday, 8 AM to 5 PM Philippine time (GMT+8). Just let me know." },
  { id: 'available', re: /24 ?\/ ?7|available (anytime|any time|all the time|24)|always available|(reach|contact|message|chat with) (you|someone) (anytime|any time|24|at night|on (the )?weekends?)|when are you available|what are your (business |office |working )?hours|business hours|office hours|working hours|are you (open|online|available)/,
    a: "Here in the chat I'm available 24/7, so you can ask me anything, any time. If you need to talk with me directly, I can connect you during business hours, Monday to Friday, 8 AM to 5 PM Philippine time (GMT+8)." },
  // ---- objections
  { id: 'expensive', re: /too expensive|expensive|can'?t afford|out of (my|our) budget|tight budget|cheaper|not worth (it|the money)|costs? too much/,
    a: "I hear you, budget matters. Most clients start small, with one automation that removes the task costing them the most hours, so it pays for itself quickly. On the free call I'll show you where the biggest return is, and you only decide after you've seen the plan and quote." },
  { id: 'diy', re: /do it myself|diy|build it myself|set it up myself|my (team|va|assistant|staff) can (do|build)|i (can|could) (just )?use (zapier|make|n8n|chatgpt)|why (would|should) i hire|why hire/,
    a: "You definitely can, and plenty of people start that way. What I bring is speed and reliability: I've built these systems many times, so you skip the trial and error, edge cases are handled, and everything is documented so your team can run it. Your hours go back into the business instead of into debugging." },
  { id: 'robotic', re: /robotic|sound like a (bot|robot)|customers (won'?t|don'?t|wouldn'?t) (like|want|trust)|impersonal|annoy (my |our )?(customers|clients|leads)|trust (an? )?(ai|bot)/,
    a: "Fair concern. I write the AI's replies in your brand's voice, give it clear rules on what it can and can't say, and set it to hand the conversation to a person whenever it's unsure or the customer asks. Done well, customers mostly notice they got a fast, helpful answer." },
  { id: 'mistakes', re: /hallucinat|make things up|makes? stuff up|gets? (it|things) wrong|wrong (answer|info|information)|(ai|bot|it) (says|said) something wrong|\b(ai|bot)\b.{0,20}\bmistakes?|\bmistakes?\b.{0,20}\b(ai|bot)\b|accura/,
    a: "The AI only answers from your own information, like your services, prices and FAQs, and anything outside that goes to a person. I test it with real scenarios before launch, and you can review every conversation." },
  { id: 'small', re: /too small|we'?re (just |only )?(a )?small|just me\b|i'?m (a )?solo|one[- ]person|not enough (leads|volume|clients)|only (get )?a few (leads|clients|inquiries)/,
    a: "Small teams usually benefit the most, because every hour you get back is your own. A simple setup, like instant replies plus automatic follow-up and booking, stops leads slipping away even at low volume." },
  { id: 'time', re: /no time|too busy|don'?t have (the )?time|takes too long to set ?up|time to (learn|set (it )?up)/,
    a: "That's exactly why I do the building. Your part is about 30 minutes on the first call and a quick review before launch; I handle the setup, testing and handover." },
  { id: 'tried', re: /tried (it|this|that|before|automation|ai|zapier|a chatbot)|didn'?t work (for us|for me|before)?|bad experience|got burned|been burned|waste of (money|time)/,
    a: "Sorry that happened, it's more common than it should be. Usually the tool wasn't the problem: it was set up without a clear process, or nobody looked after it. I start by mapping the process, test before launch, and stay on for support so it keeps working." },
  { id: 'think', re: /think about it|let me think|maybe later|not ready( yet)?\b|need to (talk|check|discuss) (it )?with|run it by|ask my (partner|team|boss)/,
    a: "Of course, take your time. If it helps, the free call is a no-pressure way to get a clear plan you can share with your team. There's nothing to pay and no obligation to go ahead." },
  { id: 'replace', re: /replace (my |our )?(staff|team|people|employees|va|receptionist|assistant)|lay ?offs?|take (our|my|their) jobs/,
    a: "The goal isn't to replace your team. It's to take repetitive work off their plate, like data entry, chasing leads and reminders, so they can focus on clients and the work that needs a person." },
  // ---- common questions
  { id: 'security', re: /secur|privacy|private|is (my|our) (data|info)|data (safe|secure|privacy|protection)|gdpr|hipaa|confidential/,
    a: "Your data stays in your own accounts, like your CRM and Google Workspace. I use secure, permission-based connections, give each automation access only to what it needs, and hand everything over to you at the end." },
  { id: 'support', re: /stops? working|breaks?\b|what if (it|something) (breaks|goes wrong|fails|stops)|maintenance|maintain|after (the )?launch|support after|ongoing support|do you (offer|provide|give) support/,
    a: "I test every build before it goes live, set up alerts in case something fails, and include support after launch. If a tool changes on its side, I fix it, and you get simple documentation so you're never stuck." },
  { id: 'guarantee', re: /guarantee|refund|money[- ]back/,
    a: "You see the full plan, scope and quote before you commit, and we agree up front on what \"done\" looks like. I don't consider a build finished until it works the way we agreed." },
  { id: 'contract', re: /lock[- ]?in|long[- ]term contract|is there a contract|sign a contract|contract length|monthly fee|retainer|subscription|minimum term/,
    a: "Projects are one-off builds with a clear scope and price. Ongoing support is optional, and you own everything I build, with no lock-in." },
  { id: 'switch', re: /do i (have|need) to (switch|change)|switch (my|our|from|to)|change (my|our) (software|crm|tools?|system)|migrat/,
    a: "No need to switch. I build on the tools you already use, and only suggest something new if it clearly saves you time or money." },
  { id: 'examples', re: /examples?|portfolio|case stud|past (work|projects)|show me (what|your|some)|samples?|see your work/,
    a: "Of course! Scroll to \"Automations I've built\" on this page or open the Projects page; each project has a short write-up of what it does. You can also run the live demo here to watch a lead get handled start to finish." },
  { id: 'chatgpt', re: /chatgpt|different from (a )?(chatbot|gpt|ai)|why not (just )?(use )?(ai|gpt)/,
    a: "ChatGPT is great, but on its own it can't reply to your leads, update your CRM or book calls. I connect AI to your actual systems, so the work happens automatically, end to end." },
  { id: 'process', re: /how (does|do) (it|this|you|we) work|what('?s| is) (the|your) process|your process|next steps?|how do (we|i) (start|get started|begin)|get started/,
    a: "It's simple: a free 30-minute call to map the task, then I send a plan with timeline and quote. Once you're happy, I build, test and launch it, and support you after." },
  { id: 'about', re: /who are you|your experience|how much experience|certified|qualif|background|how long have you/,
    a: "I'm Camile, an AI automation specialist and HighLevel Certified Admin based in the Philippines. I build AI agents, voice agents and CRM workflows for service businesses like coaches, consultants and agencies." },
  { id: 'price', skip: ['free', 'expensive'], re: /price|pricing|cost|how much|budget|rate|quote|fee|charge/,
    a: "Every build is quoted after the free call, because it depends on how many steps and tools are involved. Projects start at $200, depending on complexity, and you get a clear plan, timeline and quote before any work begins." },
  { id: 'timeline', skip: ['length'], re: /how long|timeline|turnaround|deadline|how fast|how soon/,
    a: 'It depends on the size of the build. After the call you get a written plan with a clear timeline, so you know exactly when it goes live.' },
  { id: 'tools', re: /which tools|what tools|do you (use|work with)|platforms?\b/,
    a: 'I work with GoHighLevel, n8n, Make and Zapier, plus Vapi for voice agents, Supabase, OpenRouter, Gemini, Slack, Google Workspace and SendGrid, and I build on the tools you already pay for.' },
  { id: 'where', re: /philippines|time ?zone|where are you|outside (the )?(us|philippines)|work with (international|overseas|us)/,
    a: "I'm based in the Philippines and work with clients worldwide. We'll schedule the call at a time that suits you." }
];
export function chatSide(t) {
  const hit = [];
  for (const q of CHAT_QA) {
    if (hit.length >= 2) break;
    if (q.skip && q.skip.some((id) => hit.some((h) => h.id === id))) continue;
    if (q.re.test(t)) hit.push(q);
  }
  return hit.map((q) => q.a);
}

export const CHAT_SERVICE_LIST = 'AI agents & voice bots, workflow automation, CRM & pipeline setup, funnels & websites, booking & payments, and client onboarding systems';
// "Do you build AI agents?" -> yes + the matching service. "What services do you offer?" -> the list.
function chatServices(st, text, t) {
  const after = ['booked', 'ask', 'self', 'cancelled', 'offer'].indexOf(st.stage) >= 0 ? { text: "Anything else you'd like to know?" } : chatPrompt(st);
  if (/what (services|do you (do|offer)|can you (do|help( me)? with|build|offer))|(list|tell me|show me) (of )?your services|your services|services (do )?you (offer|have|provide)|what do you specialize|specialty|specialties|your (skills|expertise)|what (are )?your skills|what kind of (work|projects)/.test(t)) {
    return [{ text: 'I help service businesses with ' + CHAT_SERVICE_LIST + '.' },
      { text: st.stage === 'biz' || st.stage === 'need' ? "Tell me what's taking up your team's time and I'll point you to the one that fits." : 'Which one sounds closest to what you need?' }];
  }
  if (!/\b(do|can|could|will|would) you (also |even |actually )?(build|make|create|do|offer|handle|set ?up|setup|help( me)? with|work on|automate|integrate|provide|design|connect|fix|manage)\b|are you able to|is (that|this|it) (one of )?your services?|do you have (a |an )?service|is .{1,40} (something|a service) you (offer|do)/.test(t)) return null;
  const svc = chatMatch(text);
  if (svc < 0) return [{ text: "That one isn't part of my core services. I focus on " + CHAT_SERVICE_LIST + ". If it ties into any of those, tell me a bit more and I'll let you know honestly if it's a fit." }, after];
  const out = [{ text: 'Yes, SERVICE is one of my services. Here is what it includes:', svc }];
  if (st.stage === 'biz' || st.stage === 'need') { st.svc = svc; st.stage = 'follow'; out.push(chatPrompt(st)); }
  else out.push(after);
  return out;
}
function chatOffer(st) { st.stage = 'offer'; return [{ text: CHAT_OFFER }]; }
export function chatResched(st) {
  st.resched = true;
  if (!st.email) { st.stage = 'email'; return [{ text: "Happy to move it for you. What's the email you booked with, so I can find your call?" }]; }
  st.stage = 'day'; return [{ text: 'Happy to move it for you. Which day works best for your new time?' }];
}
export function chatSelf(st) { st.stage = 'self'; return [{ text: "Here's my calendar. Pick any open time; it takes about a minute.", link: 'Open the calendar ↗' }]; }

export function chatStep(prev, raw) {
  const st = Object.assign({}, prev), text = String(raw || '').trim(), t = ' ' + text.toLowerCase() + ' ';
  const out = [];
  const inBooking = ['name', 'email', 'day', 'time', 'confirm', 'rs_kind', 'rs_cancel', 'cx_email'].indexOf(st.stage) >= 0;
  if (!text) return { st, out };

  // Wants to cancel or reschedule, from anywhere: lead them to a new time first.
  if (['rs_kind', 'rs_cancel', 'cx_email', 'confirm'].indexOf(st.stage) < 0 && /resched|cancel|different time|new time|move (my|the|our) (call|appointment|booking|meeting)|change (my|the|our) (call|appointment|booking|meeting)|can'?t make (it|the call)/.test(t)) {
    if (/cancel/.test(t) && !/resched/.test(t)) { st.stage = 'rs_cancel'; return { st, out: [{ text: 'Sorry to hear that. Before I cancel it, would a different time work better? I can move it for you in a few seconds.' }] }; }
    if (/resched|different time|new time|move/.test(t)) return { st, out: chatResched(st) };
    st.stage = 'rs_kind'; return { st, out: [{ text: 'No problem, I can sort that out for you.' }, chatPrompt(st)] };
  }

  // Questions answered first, so asking about the call doesn't trigger another booking.
  // A question mid-booking (it has a "?") still gets answered, then the booking picks up where it was.
  if (!inBooking || st.stage === 'confirm' || /\?/.test(text)) {
    const side = chatSide(t);
    if (side.length) {
      side.forEach((a) => out.push({ text: a }));
      out.push(['booked', 'ask', 'self', 'cancelled', 'offer'].indexOf(st.stage) >= 0 ? { text: "Anything else you'd like to know?" } : chatPrompt(st));
      return { st, out };
    }
  }

  if (!inBooking || st.stage === 'confirm' || /\?/.test(text)) {
    const svcAns = chatServices(st, text, t);
    if (svcAns) return { st, out: svcAns };
  }

  // Wants to book themselves, from anywhere.
  if (/myself|my own|on my own|own time|the link|the calendar|i'?ll book/.test(t)) return { st, out: chatSelf(st) };
  // Wants a call booked for them.
  if (/book it for me|book for me|book me|for me\b/.test(t)) { st.stage = 'name'; return { st, out: [{ text: st.name ? 'Sure! Which day works best?' : "Great, let's get you booked. What's your name?" }] }; }
  if (!inBooking && /\b(book|schedule|call|meeting|talk to|speak)\b/.test(t) && st.stage !== 'offer') return { st, out: chatOffer(st) };



  switch (st.stage) {
    case 'rs_kind': {
      if (/cancel/.test(t)) { st.stage = 'rs_cancel'; out.push({ text: 'Sorry to hear that. Before I cancel it, would a different time work better? I can move it for you in a few seconds.' }); }
      else out.push.apply(out, chatResched(st));
      break;
    }
    case 'rs_cancel': {
      if (/\b(yes|sure|ok|okay|yeah|new time|move|find)\b/.test(t)) { out.push.apply(out, chatResched(st)); break; }
      if (st.email) { st.stage = 'cancelled'; out.push({ text: "Done, your call is cancelled. Whenever you're ready, message me here and I'll book you straight back in." }); break; }
      st.stage = 'cx_email'; out.push({ text: "Understood. What's the email you booked with, so I can cancel the right call?" });
      break;
    }
    case 'cx_email': {
      const m = text.match(/[^\s@]+@[^\s@]+\.[^\s@]{2,}/);
      if (!m) { out.push({ text: "That email doesn't look quite right. Could you double-check it?" }); break; }
      st.email = m[0]; st.stage = 'cancelled';
      out.push({ text: 'Done, your call for ' + st.email + " is cancelled. Whenever you're ready, message me here and I'll book you straight back in." });
      break;
    }
    case 'biz': {
      st.biz = text;
      const other = /something else|other/i.test(text);
      out.push({ text: other ? 'Got it.' : 'Nice, ' + text.toLowerCase() + ' is a great fit for automation.' });
      st.stage = 'need'; out.push(chatPrompt(st));
      break;
    }
    case 'need': case 'ask': case 'self': case 'booked': case 'offer': case 'cancelled': {
      if (st.stage === 'offer' && /question|not yet|^ *no\b|later/.test(t)) { st.stage = 'ask'; out.push({ text: 'Of course. What would you like to know?' }); break; }
      if (st.stage === 'offer' && /\b(yes|sure|ok|okay|yeah|please)\b/.test(t)) { st.stage = 'name'; out.push({ text: "Great, let's get you booked. What's your name?" }); break; }
      if ((st.stage === 'booked' || st.stage === 'self' || st.stage === 'cancelled') && /question/.test(t)) { st.stage = 'ask'; out.push({ text: 'Sure, what would you like to know?' }); break; }
      const chip = CHAT_NEEDS.find((n) => n.label.toLowerCase() === text.toLowerCase());
      const svc = chip ? chip.svc : chatMatch(text);
      if (svc < 0) {
        out.push({ text: st.stage === 'need'
          ? "I want to point you the right way. Could you tell me a bit more, like \"we miss leads after hours\" or \"onboarding takes forever\"?"
          : "Good question. That's one I can answer best on the free call, once I see your exact setup." });
        if (st.stage !== 'need') { st.stage = 'offer'; out.push({ text: 'Want me to book that call for you, or would you rather pick a time yourself?' }); }
        break;
      }
      const first = st.stage === 'need';
      st.svc = svc;
      out.push({ text: (first ? 'Sounds like a job for ' : 'That falls under ') + 'SERVICE. Here is what that looks like:', svc });
      if (first) { st.stage = 'follow'; out.push(chatPrompt(st)); }
      else { st.stage = 'offer'; out.push({ text: 'Want me to book a free call to map it out, or would you rather pick a time yourself?' }); }
      break;
    }
    case 'follow': {
      out.push({ text: CHAT_FOLLOW[st.svc].a });
      st.stage = 'tools'; out.push(chatPrompt(st));
      break;
    }
    case 'tools': {
      st.tools = text;
      out.push({ text: /nothing|none|no tools|not yet/i.test(text)
        ? "No problem. I'll recommend the simplest setup for where you are, so you don't pay for tools you won't use."
        : 'Good news: I work with ' + text + ' regularly, so the system can build on what you already have.' });
      out.push.apply(out, chatOffer(st));
      break;
    }
    case 'name': {
      st.name = text.replace(/^(i'?m|my name is|it'?s|this is)\s+/i, '').slice(0, 40);
      st.stage = 'email'; out.push({ text: 'Thanks, ' + st.name.split(' ')[0] + "! What's the best email for the calendar invite?" });
      break;
    }
    case 'email': {
      const m = text.match(/[^\s@]+@[^\s@]+\.[^\s@]{2,}/);
      if (!m) { out.push({ text: "That email doesn't look quite right. Could you double-check it?" }); break; }
      st.email = m[0]; st.stage = 'day'; out.push(chatPrompt(st));
      break;
    }
    case 'day': {
      st.day = text.slice(0, 30); st.stage = 'time'; out.push(chatPrompt(st));
      break;
    }
    case 'time': {
      st.time = text.slice(0, 20); st.stage = 'confirm';
      if (st.resched) { out.push({ text: 'Got it: I\'ll move your discovery call to ' + st.day + ' at ' + st.time + ' (Philippine time) and send the updated invite to ' + st.email + '. Shall I book it for you?' }); break; }
      out.push({ text: "Here's what I have: a free 30-minute discovery call with me on " + st.day + ' at ' + st.time + ' (Philippine time), for ' + st.name + ', with the invite sent to ' + st.email + '. Shall I confirm it?' });
      break;
    }
    case 'confirm': {
      if (/change|different|another|no\b/.test(t)) { st.stage = 'day'; out.push({ text: 'No problem. Which day works best?' }); break; }
      if (/confirm|yes|sure|ok|okay|book|correct|perfect/.test(t)) {
        st.stage = 'booked';
        const first = st.name ? ', ' + st.name.split(' ')[0] : '';
        out.push({ text: st.resched ? 'Done' + first + '! Your call is moved.' : "You're all set" + first + '!', booked: true });
        st.resched = false;
        break;
      }
      out.push(chatPrompt(st));
      break;
    }
    default: out.push(chatPrompt(st));
  }
  return { st, out };
}
