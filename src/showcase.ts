import { BuildStatus, ShowcaseEntry } from './types';

export const STATUS_META: Record<BuildStatus, { label: string; meaning: string }> = {
  completed: {
    label: 'Completed',
    meaning: 'Built and tested end to end on sample data. Not a client deployment unless stated.',
  },
  'in-progress': {
    label: 'In progress',
    meaning: 'Partly built. The card lists which workflows exist and which are still planned.',
  },
  concept: {
    label: 'Concept',
    meaning: 'A designed blueprint. Nothing is built or deployed yet.',
  },
};

/* ------------------------------------------------------------------ */
/* DEMOS: one end-to-end system per business type                      */
/* ------------------------------------------------------------------ */

export const DEMOS: ShowcaseEntry[] = [
  {
    id: 'demo-study-abroad',
    kind: 'demo',
    number: 1,
    title: 'Study-Abroad Webinar & Enquiry Assistant',
    category: 'Education consultancy',
    status: 'in-progress',
    oneLiner: 'Registers students for a webinar, reminds them until the day, answers their questions, and hands warm leads to a counsellor.',
    problem: 'Consultancies lose students between registration and the webinar, and after it. Replies are slow and follow-up depends on one person remembering.',
    honestyNote: 'Core workflows are built and were tested on sample data only. The owner report is still planned. Not live with any real consultancy.',
    workflows: [
      { name: 'Registration intake', trigger: 'Form', does: 'Takes sign-ups from a landing page or an existing Google Form into one student record.', state: 'built' },
      { name: 'Reminder sequence', trigger: 'Schedule', does: 'Sends reminders from registration day to webinar day, capped at 7 per student.', state: 'built' },
      { name: 'Student Q&A assistant', trigger: 'Chat message', does: 'Answers questions from an approved FAQ sheet and keeps the conversation context per student.', ai: 'Reply drafting from approved answers', state: 'built' },
      { name: 'Counsellor handover', trigger: 'Chat message', does: 'Alerts a counsellor when a student asks something outside the FAQ. A Bot paused switch stops the assistant for that student.', ai: 'Intent and escalation check', state: 'built' },
      { name: 'Owner weekly report', trigger: 'Schedule', does: 'Summarises registrations, attendance, questions asked and handovers.', state: 'planned' },
    ],
    humanApproval: 'A counsellor takes over any student the assistant cannot answer, and can pause the bot per student.',
    dataStore: 'Google Sheets (students, chats, FAQ, reminders)',
    ownerView: 'Weekly report sheet and summary message (planned)',
    stack: ['n8n', 'Groq', 'Google Sheets', 'Google Calendar', 'Telegram demo channel'],
    githubUrl: 'https://github.com/Samhita1008/edit-theory-agents/tree/main/9-enquiry-assistant',
    liveUrl: '/demos/study-abroad/index.html',
  },
  {
    id: 'demo-real-estate',
    kind: 'demo',
    number: 2,
    title: 'Real Estate Lead-to-Site-Visit',
    category: 'Real estate',
    status: 'concept',
    oneLiner: 'Captures property enquiries, qualifies them, books the site visit, and chases no-shows.',
    problem: 'Enquiries arrive from portals, ads and calls at all hours. Slow replies and missed visits are where deals quietly die.',
    honestyNote: 'Concept blueprint. No workflow is built or deployed yet.',
    workflows: [
      { name: 'Lead capture', trigger: 'Webhook', does: 'Collects leads from portals, ad forms and the website into one lead record, removing duplicates.', state: 'planned' },
      { name: 'Qualification', trigger: 'Chat message', does: 'Asks budget, location and timeline, then scores the lead.', ai: 'Lead scoring and reply drafting', state: 'planned' },
      { name: 'Site-visit booking', trigger: 'Chat message', does: 'Offers free slots from the calendar and confirms the visit with directions.', state: 'planned' },
      { name: 'Reminders and no-show recovery', trigger: 'Schedule', does: 'Reminds before the visit and reschedules anyone who did not turn up.', ai: 'Tone-matched rescheduling message', state: 'planned' },
      { name: 'Sales handover and owner report', trigger: 'Schedule', does: 'Passes hot leads to a sales executive and sends a weekly pipeline report.', state: 'planned' },
    ],
    humanApproval: 'A sales executive approves or takes over every lead scored hot before the buyer is contacted by a person.',
    dataStore: 'Google Sheets (leads, visits, properties)',
    ownerView: 'Weekly pipeline report: leads, visits booked, visits held, no-shows',
    stack: ['n8n', 'Groq', 'Google Sheets', 'Google Calendar'],
  },
  {
    id: 'demo-clinic',
    kind: 'demo',
    number: 3,
    title: 'Clinic Appointment Lifecycle',
    category: 'Healthcare front desk',
    status: 'concept',
    oneLiner: 'Handles booking, reminders, reschedules, cancellations and follow-ups for a clinic front desk.',
    problem: 'No-shows and phone tag eat front-desk time and leave empty slots that could have been filled.',
    honestyNote: 'Concept blueprint. Nothing is built. It is scheduling only: no medical advice, and no real patient data would be used in a demo.',
    workflows: [
      { name: 'Booking intake', trigger: 'Chat message', does: 'Collects the reason, preferred time and doctor, then books an open slot.', ai: 'Intent detection', state: 'planned' },
      { name: 'Confirmation and reminders', trigger: 'Schedule', does: 'Confirms the booking and reminds the patient before the visit.', state: 'planned' },
      { name: 'Reschedule and cancel', trigger: 'Chat message', does: 'Handles change requests and offers the next free slot.', ai: 'Request classification', state: 'planned' },
      { name: 'Waitlist fill', trigger: 'Sheet change', does: 'When a slot opens, offers it to the next person on the waitlist.', state: 'planned' },
      { name: 'Follow-up and owner report', trigger: 'Schedule', does: 'Sends a post-visit message and a weekly report on bookings, no-shows and filled slots.', state: 'planned' },
    ],
    humanApproval: 'Front-desk staff approve exceptions, and any question about symptoms or treatment goes straight to a person.',
    dataStore: 'Google Sheets (appointments, doctors, waitlist)',
    ownerView: 'Weekly report: bookings, no-show rate, slots refilled',
    stack: ['n8n', 'Groq', 'Google Sheets', 'Google Calendar'],
  },
  {
    id: 'demo-b2b-quotation',
    kind: 'demo',
    number: 4,
    title: 'B2B Enquiry-to-Quotation',
    category: 'B2B sales',
    status: 'concept',
    oneLiner: 'Turns an incoming enquiry into a priced draft quotation, approved by the owner before it is sent.',
    problem: 'Quotes take hours of back and forth, and enquiries that wait a day often go to a faster supplier.',
    honestyNote: 'Concept blueprint. Nothing is built or deployed yet.',
    workflows: [
      { name: 'Enquiry intake', trigger: 'Email', does: 'Reads enquiries from email or a web form into a structured request.', ai: 'Requirement extraction', state: 'planned' },
      { name: 'Clarifying questions', trigger: 'Chat message', does: 'Asks the buyer for any missing quantity, spec or delivery detail.', ai: 'Gap detection and question drafting', state: 'planned' },
      { name: 'Quotation draft', trigger: 'Sheet change', does: 'Prices the request from the price sheet and builds a quotation document.', state: 'planned' },
      { name: 'Owner approval and send', trigger: 'Webhook', does: 'Owner approves or edits the draft, then it is sent to the buyer.', state: 'planned' },
      { name: 'Follow-up and win/loss log', trigger: 'Schedule', does: 'Follows up on unanswered quotes and records the outcome for the report.', state: 'planned' },
    ],
    humanApproval: 'The owner approves every quotation before it leaves.',
    dataStore: 'Google Sheets (enquiries, price list, quotes)',
    ownerView: 'Report of quotes sent, win rate and average response time',
    stack: ['n8n', 'Groq', 'Gmail', 'Google Sheets', 'Google Docs'],
  },
  {
    id: 'demo-invoice-to-cash',
    kind: 'demo',
    number: 5,
    title: 'Invoice-to-Cash Collection',
    category: 'Finance operations',
    status: 'concept',
    oneLiner: 'Reminds customers about unpaid invoices, reads their replies, and escalates disputes to a person.',
    problem: 'Chasing payments is awkward and easy to forget, so cash arrives late even when customers intend to pay.',
    honestyNote: 'Concept blueprint. Nothing is built. A demo would use sample invoices and never move real money.',
    workflows: [
      { name: 'Invoice intake', trigger: 'Sheet change', does: 'Picks up new invoices from the ledger sheet and sets due dates.', state: 'planned' },
      { name: 'Reminder ladder', trigger: 'Schedule', does: 'Sends friendly, firm and final reminders on a fixed schedule.', ai: 'Tone-matched reminder drafting', state: 'planned' },
      { name: 'Reply handling', trigger: 'Email', does: 'Reads replies and tags them as paid, promised date or dispute.', ai: 'Reply classification', state: 'planned' },
      { name: 'Escalation approval', trigger: 'Webhook', does: 'Sends disputes and late accounts to the owner for a decision.', state: 'planned' },
      { name: 'Aging report', trigger: 'Schedule', does: 'Reports what is owed, what is overdue and what was collected.', state: 'planned' },
    ],
    humanApproval: 'The owner approves every escalation and any message to a disputed account.',
    dataStore: 'Google Sheets (invoice ledger, reminder log)',
    ownerView: 'Weekly aging and collection report',
    stack: ['n8n', 'Groq', 'Gmail', 'Google Sheets'],
  },
];

/* ------------------------------------------------------------------ */
/* PROJECTS: larger builds                                             */
/* ------------------------------------------------------------------ */

export const BUILDS: ShowcaseEntry[] = [
  {
    id: 'project-enquiry-assistant',
    kind: 'project',
    number: 1,
    title: 'Enquiry Assistant',
    category: 'AI enquiry management',
    status: 'completed',
    oneLiner: 'Replies to customer enquiries instantly, answers from business-approved information, books calls and keeps the team in control.',
    problem: 'Businesses lose potential customers when enquiries arrive after hours or wait too long for a response.',
    honestyNote: 'Built and tested on sample data through a Telegram demo. Not piloted with a real business. WhatsApp integration requires the business API setup.',
    workflows: [
      { name: 'Instant enquiry replies', trigger: 'Chat message', does: 'Responds to new customer enquiries at any hour in a natural tone.', ai: 'Reply drafting from approved business information', state: 'built' },
      { name: 'Approved knowledge answers', trigger: 'Chat message', does: 'Answers common questions and objections from a Business Knowledge sheet controlled by the business. Uncovered questions go to the team.', ai: 'Question matching against approved answers', state: 'built' },
      { name: 'Call booking', trigger: 'Chat message', does: 'Offers an available time and books the call on the calendar.', state: 'built' },
      { name: 'Lead logging', trigger: 'Chat message', does: 'Saves each enquiry to a leads sheet.', state: 'built' },
      { name: 'Manager bot and team handover', trigger: 'Chat message', does: 'Gives the team visibility into incoming enquiries and lets a person step in at any point.', state: 'built' },
    ],
    humanApproval: 'The team can monitor every enquiry and take over at any point. Questions outside the approved knowledge are handed to a person.',
    dataStore: 'Google Sheets (Business Knowledge and Demo Leads)',
    ownerView: 'Manager bot for enquiry visibility and team intervention',
    stack: ['n8n', 'Groq', 'Google Sheets', 'Google Calendar', 'Telegram'],
    githubUrl: 'https://github.com/Samhita1008/edit-theory-agents/tree/main/9-enquiry-assistant',
  },
  {
    id: 'project-rwa',
    kind: 'project',
    number: 2,
    title: 'RWA Complaint & Vendor Coordination',
    category: 'Society operations',
    status: 'completed',
    oneLiner: 'Runs complaints, vendor dispatch, resolution tracking and notices for an apartment society, with the secretary approving anything that goes outside.',
    problem: 'Society complaints get lost in group chats, vendors are chased by hand, and residents never hear back.',
    honestyNote: 'Built and tested end to end on test data. Not piloted with a real society. Vendor messages still need a manual WhatsApp tap until the WhatsApp API is connected.',
    workflows: [
      { name: 'Complaint intake', trigger: 'Chat message', does: 'A resident messages the bot. A ticket is logged with an ID.', ai: 'Category and urgency classification', state: 'built' },
      { name: 'Vendor dispatch', trigger: 'Sheet change', does: 'Drafts a vendor message from a per-category list. The secretary approves it first.', ai: 'Vendor message drafting', state: 'built' },
      { name: 'Status tracking', trigger: 'Chat message', does: 'The secretary resolves a ticket with one command and the resident is told.', state: 'built' },
      { name: 'Notice broadcast', trigger: 'Chat message', does: 'A notice is drafted, previewed and approved once, then sent with acknowledgements logged.', ai: 'Notice formatting', state: 'built' },
    ],
    humanApproval: 'The secretary approves every vendor message and every notice.',
    dataStore: 'Google Sheets (complaints, residents, vendors)',
    ownerView: 'Ticket log with status, category and acknowledgement tracking',
    stack: ['n8n', 'Groq', 'Google Sheets', 'Telegram'],
    legacyId: 'project-rwa-society',
    githubUrl: 'https://github.com/Samhita1008/edit-theory-agents/tree/main/7-rwa-society-agent',
  },
  {
    id: 'project-concierge',
    kind: 'project',
    number: 3,
    title: 'Edit Theory Concierge',
    category: 'Full-stack booking product',
    status: 'completed',
    oneLiner: 'A customer-facing booking product for local service businesses: search, book, confirm and track in real time.',
    problem: 'Local venues lose bookings because enquiries wait for someone to answer them by hand.',
    honestyNote: 'Runs in demo mode. Venue data is free OpenStreetMap data and the venue confirmation is simulated. Google Places and WhatsApp nodes are built but not connected. No real venue partners yet.',
    workflows: [
      { name: 'Venue discovery', trigger: 'Webhook', does: 'Finds nearby venues by category and location.', state: 'built' },
      { name: 'Booking and validation', trigger: 'Webhook', does: 'Checks the slot, blocks double-booking, assigns a reference and logs the booking.', ai: 'Request parsing', state: 'built' },
      { name: 'Venue confirmation (simulated)', trigger: 'Webhook', does: 'Simulates a venue accepting or declining after a short delay.', state: 'built' },
      { name: 'Status polling', trigger: 'Webhook', does: 'Lets the customer screen show live booking status.', state: 'built' },
      { name: 'Itinerary email', trigger: 'Webhook', does: 'Sends the confirmation with reference and calendar details.', state: 'built' },
    ],
    humanApproval: 'In production the venue confirms or declines each booking. Today that step is simulated.',
    dataStore: 'Google Sheets (bookings and status)',
    ownerView: 'Booking sheet with status for each reservation',
    stack: ['React', 'TypeScript', 'n8n', 'Groq', 'OpenStreetMap', 'Google Sheets', 'Gmail'],
    legacyId: 'project-concierge',
    githubUrl: 'https://github.com/Samhita1008/edit-theory-concierge',
    liveUrl: 'https://edit-theory-concierge-s6ra.vercel.app',
  },
  {
    id: 'project-contract-redlining',
    kind: 'project',
    number: 4,
    title: 'Contract Redlining Agent',
    category: 'Legal operations',
    status: 'in-progress',
    oneLiner: 'Reviews a contract clause by clause against a playbook, scores the risk, and sends it to counsel for approval.',
    problem: 'Reviewing routine contracts clause by clause is slow, and risky terms are easy to miss under time pressure.',
    honestyNote: 'Built and validated in n8n but not yet run end to end on a real contract. Playbook rows are samples. It supports a lawyer and gives no legal advice.',
    workflows: [
      { name: 'Intake', trigger: 'Webhook', does: 'Takes the contract and deal details and rejects bad requests before any AI call.', state: 'built' },
      { name: 'Prepare', trigger: 'Webhook', does: 'Extracts text, hashes it and splits it into clauses against the playbook.', state: 'built' },
      { name: 'Clause review', trigger: 'Webhook', does: 'Returns a risk level, the deviation and suggested redline language per clause.', ai: 'Clause review against playbook', state: 'built' },
      { name: 'Score and route', trigger: 'Webhook', does: 'Scores risk from 0 to 100 and routes to escalation, counsel review or fast track.', state: 'built' },
      { name: 'Counsel approval', trigger: 'Email', does: 'Counsel approves or rejects from an emailed report. Nothing reaches the counterparty automatically.', state: 'built' },
    ],
    humanApproval: 'Counsel approves or rejects every review before anything is sent.',
    dataStore: 'Google Sheets (playbook, reviews, fees)',
    ownerView: 'Risk report per contract and a fee log',
    stack: ['n8n', 'Anthropic Claude', 'Google Sheets', 'Gmail'],
    legacyId: 'project-contract-redlining',
    githubUrl: 'https://github.com/Samhita1008/edit-theory-agents/tree/main/8-contract-redlining-agent',
  },
  {
    id: 'project-lead-engine',
    kind: 'project',
    number: 5,
    title: 'Lead Generation Engine',
    category: 'Lead discovery and outreach',
    status: 'completed',
    oneLiner: 'Finds and qualifies prospects, then runs a personalised follow-up sequence and tracks replies.',
    problem: 'Building lead lists and writing outreach by hand takes days and is rarely followed up consistently.',
    honestyNote: 'Combines two builds, the Lead Discovery System and the AI Outreach System. Both were built and tested as spec projects, not for a paying client.',
    workflows: [
      { name: 'Lead discovery', trigger: 'Webhook', does: 'Takes a niche and location, then extracts public business details.', state: 'built' },
      { name: 'Qualification', trigger: 'Webhook', does: 'Checks contact details, filters weak leads and scores the rest.', ai: 'Lead qualification and opener writing', state: 'built' },
      { name: 'Outreach send', trigger: 'Schedule', does: 'Sends a personalised first email from the lead sheet.', ai: 'Personalised opener', state: 'built' },
      { name: 'Follow-up cadence', trigger: 'Schedule', does: 'Follows up on days 3, 7 and 10 with a changing angle.', state: 'built' },
      { name: 'Reply tracker', trigger: 'Email', does: 'Detects replies, classifies them and updates the lead status.', ai: 'Reply classification', state: 'built' },
    ],
    humanApproval: 'Drafts can be reviewed before sending, and replies are handed to a person.',
    dataStore: 'Google Sheets lead database',
    ownerView: 'Lead sheet with status, sequence stage and reply outcome',
    stack: ['n8n', 'Groq', 'Web scraping', 'Google Sheets', 'Gmail'],
    githubUrl: 'https://github.com/Samhita1008/edit-theory-agents',
  },
];

export const ALL_ENTRIES: ShowcaseEntry[] = [...DEMOS, ...BUILDS];

/**
 * Videos are picked up automatically. Drop a file named after the entry id
 * into src/videos, for example src/videos/demo-clinic.mp4, and it appears.
 */
const videoFiles = import.meta.glob('./videos/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const externalVideoFiles: Record<string, string> = {
  'demo-study-abroad': 'https://edit-theory-video.hatchable.site/videos/study-abroad-webinar.mp4',
  'project-enquiry-assistant': 'https://edit-theory-video.hatchable.site/videos/enquiry-assistant.mp4',
  'project-rwa': 'https://edit-theory-video.hatchable.site/videos/rwa-complaint-vendor-coordination.mp4',
  'project-concierge': 'https://edit-theory-video.hatchable.site/videos/edit-theory-concierge.mp4',
  'project-lead-engine': 'https://edit-theory-video.hatchable.site/videos/lead-generation-engine.mp4',
};

export function getVideoUrl(id: string): string | null {
  for (const [path, url] of Object.entries(videoFiles)) {
    const name = path.split('/').pop()!.replace(/\.(mp4|webm)$/, '');
    if (name === id) return url;
  }
  return externalVideoFiles[id] ?? null;
}
