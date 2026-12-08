// Demo data for the client portal. Replace with API calls when the backend exists.

export type TeamRole = "Reverse Recruiter" | "Career Coach" | "Customer Success Manager";

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  initials: string;
  color: string;
  email: string;
  bio: string;
}

export const client = {
  name: "Daniel Reyes",
  firstName: "Daniel",
  email: "daniel.reyes@example.com",
  title: "VP of Operations",
  location: "Miami, FL",
  plan: "Standard" as "Basic" | "Standard" | "Premium",
  planPrice: 1499,
  status: "Active search",
  startDate: "2026-10-12",
  guaranteeEnd: "2027-04-12",
  onboardingProgress: 100,
};

export const team: TeamMember[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    role: "Reverse Recruiter",
    initials: "SM",
    color: "brand",
    email: "sarah@mypersonalrecruiter.com",
    bio: "Runs your search day to day: sourcing roles, applying and outreach to hiring managers.",
  },
  {
    id: "t2",
    name: "Marcus Chen",
    role: "Career Coach",
    initials: "MC",
    color: "accent",
    email: "marcus@mypersonalrecruiter.com",
    bio: "Certified career coach. Interview prep, branding review and negotiation coaching.",
  },
  {
    id: "t3",
    name: "Priya Nair",
    role: "Customer Success Manager",
    initials: "PN",
    color: "grape",
    email: "priya@mypersonalrecruiter.com",
    bio: "Your point of contact for onboarding, account questions and escalations.",
  },
];

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "Onsite";
  salary?: string;
  match: number;
  source: string;
  rationale: string;
  postedDays: number;
  industry: string;
}

export const pendingJobs: Job[] = [
  {
    id: "j1",
    title: "VP, Supply Chain Operations",
    company: "Northwind Logistics",
    location: "Miami, FL",
    workMode: "Hybrid",
    salary: "$210K – $245K",
    match: 94,
    source: "LinkedIn",
    rationale: "Direct match on multi-site ops leadership and your 3PL background. Reports to COO.",
    postedDays: 2,
    industry: "Logistics",
  },
  {
    id: "j2",
    title: "Head of Operations",
    company: "Brightline Health",
    location: "Remote (US)",
    workMode: "Remote",
    salary: "$195K – $230K",
    match: 89,
    source: "Indeed",
    rationale: "Series C healthtech scaling to 4 new states. Needs someone who has built ops teams from 20 to 100+.",
    postedDays: 1,
    industry: "Healthcare",
  },
  {
    id: "j3",
    title: "Senior Director, Global Operations",
    company: "Atlas Manufacturing",
    location: "Fort Lauderdale, FL",
    workMode: "Onsite",
    salary: "$185K – $210K",
    match: 82,
    source: "Recruiting network",
    rationale: "Introduced by a partner agency. Strong fit on lean and cost programs; title is one level below target.",
    postedDays: 4,
    industry: "Manufacturing",
  },
  {
    id: "j4",
    title: "COO",
    company: "Coastal Retail Group",
    location: "Tampa, FL",
    workMode: "Hybrid",
    match: 78,
    source: "Hiring manager outreach",
    rationale: "Stretch role. CEO replied to outreach and asked for a resume. Salary not disclosed.",
    postedDays: 3,
    industry: "Retail",
  },
  {
    id: "j5",
    title: "VP of Operations",
    company: "Helios Energy",
    location: "Remote (US)",
    workMode: "Remote",
    salary: "$220K + equity",
    match: 91,
    source: "Glassdoor",
    rationale: "Renewable energy operator. Your vendor consolidation results map closely to the job description.",
    postedDays: 0,
    industry: "Energy",
  },
  {
    id: "j6",
    title: "Director of Operations Excellence",
    company: "Summit Foods",
    location: "Orlando, FL",
    workMode: "Hybrid",
    salary: "$165K – $180K",
    match: 71,
    source: "Dice",
    rationale: "Good company fit, but salary is below your floor. Sent so you can decide.",
    postedDays: 5,
    industry: "Food & Beverage",
  },
];

export const stages = [
  "Approved",
  "Applied",
  "Responded",
  "Screening",
  "Interview",
  "Final",
  "Offer",
] as const;
export type Stage = (typeof stages)[number] | "Accepted" | "Rejected" | "Withdrawn" | "On hold";

export interface Application {
  id: string;
  title: string;
  company: string;
  stage: Stage;
  appliedOn: string;
  source: string;
  resumeVersion: string;
  contact?: string;
  addedBy: "Team" | "You";
  lastUpdate: string;
}

export const applications: Application[] = [
  { id: "a1", title: "VP Operations", company: "Meridian Freight", stage: "Interview", appliedOn: "2026-11-04", source: "LinkedIn", resumeVersion: "v3 (Approved)", contact: "Laura Kim, Talent Partner", addedBy: "Team", lastUpdate: "2 days ago" },
  { id: "a2", title: "Head of Ops", company: "Kinetic Labs", stage: "Final", appliedOn: "2026-10-28", source: "Hiring manager outreach", resumeVersion: "v3 (Approved)", contact: "Tom Alvarez, CEO", addedBy: "Team", lastUpdate: "Today" },
  { id: "a3", title: "VP Supply Chain", company: "Orion Distribution", stage: "Screening", appliedOn: "2026-11-15", source: "Indeed", resumeVersion: "v3 (Approved)", addedBy: "Team", lastUpdate: "Yesterday" },
  { id: "a4", title: "Director, Operations", company: "Pinecrest Systems", stage: "Applied", appliedOn: "2026-12-03", source: "Glassdoor", resumeVersion: "v3 (Approved)", addedBy: "Team", lastUpdate: "5 days ago" },
  { id: "a5", title: "VP Operations", company: "Lumen Biotech", stage: "Applied", appliedOn: "2026-12-05", source: "LinkedIn", resumeVersion: "v3 (Approved)", addedBy: "Team", lastUpdate: "3 days ago" },
  { id: "a6", title: "COO", company: "Bayview Hospitality", stage: "Responded", appliedOn: "2026-11-22", source: "Recruiting network", resumeVersion: "v3 (Approved)", contact: "Executive Search Partners", addedBy: "Team", lastUpdate: "4 days ago" },
  { id: "a7", title: "VP Operations", company: "Vantage Robotics", stage: "Offer", appliedOn: "2026-10-20", source: "LinkedIn", resumeVersion: "v2", contact: "Rachel Owens, VP People", addedBy: "Team", lastUpdate: "Today" },
  { id: "a8", title: "SVP Operations", company: "Greenfield Partners", stage: "Approved", appliedOn: "2026-12-07", source: "LinkedIn", resumeVersion: "v3 (Approved)", addedBy: "Team", lastUpdate: "Yesterday" },
  { id: "a9", title: "Head of Operations", company: "Redwood Analytics", stage: "Applied", appliedOn: "2026-12-01", source: "Company site", resumeVersion: "v3 (Approved)", addedBy: "You", lastUpdate: "1 week ago" },
  { id: "a10", title: "VP Ops & Strategy", company: "Clearwater Media", stage: "Rejected", appliedOn: "2026-11-02", source: "Indeed", resumeVersion: "v2", addedBy: "Team", lastUpdate: "2 weeks ago" },
  { id: "a11", title: "Director of Ops", company: "Silverline Retail", stage: "On hold", appliedOn: "2026-11-10", source: "Dice", resumeVersion: "v2", addedBy: "Team", lastUpdate: "10 days ago" },
  { id: "a12", title: "VP Operations", company: "Crescent Pharma", stage: "Interview", appliedOn: "2026-11-12", source: "Hiring manager outreach", resumeVersion: "v3 (Approved)", contact: "Dr. Neil Patel, COO", addedBy: "Team", lastUpdate: "Yesterday" },
];

export interface Activity {
  id: string;
  who: string;
  action: string;
  when: string;
  kind: "job" | "application" | "document" | "interview" | "outreach" | "coaching";
}

export const activity: Activity[] = [
  { id: "f1", who: "Sarah Mitchell", action: "sent 6 new jobs for your approval", when: "35 min ago", kind: "job" },
  { id: "f2", who: "Sarah Mitchell", action: "logged an offer from Vantage Robotics", when: "2 hours ago", kind: "application" },
  { id: "f3", who: "Marcus Chen", action: "added prep notes for your Kinetic Labs final round", when: "Today, 9:10 AM", kind: "interview" },
  { id: "f4", who: "Sarah Mitchell", action: "messaged the COO of Crescent Pharma on LinkedIn", when: "Yesterday", kind: "outreach" },
  { id: "f5", who: "Sarah Mitchell", action: "applied to Lumen Biotech — VP Operations", when: "Dec 5", kind: "application" },
  { id: "f6", who: "Marcus Chen", action: "uploaded Cover Letter v2 for review", when: "Dec 4", kind: "document" },
  { id: "f7", who: "Marcus Chen", action: "completed coaching session: Executive presence", when: "Dec 3", kind: "coaching" },
];

export interface DocItem {
  id: string;
  name: string;
  type: "Resume" | "Cover letter" | "Thank-you letter" | "LinkedIn content" | "Certificate";
  version: string;
  status: "Approved" | "Needs your review" | "In progress" | "Changes requested";
  updated: string;
  author: string;
}

export const documents: DocItem[] = [
  { id: "d1", name: "Executive Resume — Operations", type: "Resume", version: "v3", status: "Approved", updated: "Nov 18", author: "Marcus Chen" },
  { id: "d2", name: "Cover Letter — General", type: "Cover letter", version: "v2", status: "Needs your review", updated: "Dec 4", author: "Marcus Chen" },
  { id: "d3", name: "LinkedIn Headline & About", type: "LinkedIn content", version: "v2", status: "Approved", updated: "Nov 20", author: "Marcus Chen" },
  { id: "d4", name: "Thank-you Letter Template", type: "Thank-you letter", version: "v1", status: "In progress", updated: "Dec 6", author: "Marcus Chen" },
  { id: "d5", name: "Resume — Supply Chain Variant", type: "Resume", version: "v1", status: "Changes requested", updated: "Dec 2", author: "Marcus Chen" },
  { id: "d6", name: "Lean Six Sigma Black Belt", type: "Certificate", version: "v1", status: "Approved", updated: "Oct 14", author: "You" },
];

export interface Interview {
  id: string;
  company: string;
  title: string;
  round: string;
  date: string; // ISO
  time: string;
  timezone: string;
  format: "Video" | "Phone" | "Onsite";
  interviewers: string[];
  prepNotes: string;
  status: "Upcoming" | "Completed";
}

export const interviews: Interview[] = [
  { id: "i1", company: "Kinetic Labs", title: "Head of Ops", round: "Final round — CEO & Board member", date: "2026-12-10", time: "10:00 AM", timezone: "ET", format: "Onsite", interviewers: ["Tom Alvarez (CEO)", "Jean Moreau (Board)"], prepNotes: "Lead with the 3PL consolidation story ($4.2M saved). Expect questions on scaling from 2 to 5 warehouses. Bring a 30-60-90 plan.", status: "Upcoming" },
  { id: "i2", company: "Meridian Freight", title: "VP Operations", round: "Panel — Ops leadership", date: "2026-12-11", time: "2:30 PM", timezone: "ET", format: "Video", interviewers: ["Laura Kim", "Ben Ortiz", "Alicia Grant"], prepNotes: "Panel focuses on change management. Use the STAR stories from session 4.", status: "Upcoming" },
  { id: "i3", company: "Crescent Pharma", title: "VP Operations", round: "Hiring manager screen", date: "2026-12-15", time: "11:00 AM", timezone: "ET", format: "Phone", interviewers: ["Dr. Neil Patel (COO)"], prepNotes: "Regulated environment: highlight GMP exposure and audit readiness work.", status: "Upcoming" },
  { id: "i4", company: "Vantage Robotics", title: "VP Operations", round: "Final — Executive team", date: "2026-11-25", time: "1:00 PM", timezone: "PT", format: "Video", interviewers: ["Rachel Owens", "Sam Lee"], prepNotes: "Completed. Offer received Dec 8.", status: "Completed" },
];

export interface CoachingSession {
  id: string;
  topic: string;
  date: string;
  time: string;
  coach: string;
  status: "Scheduled" | "Completed";
  actionItems?: string[];
}

export const coachingSessions: CoachingSession[] = [
  { id: "c1", topic: "Mock interview: Kinetic Labs final", date: "2026-12-09", time: "4:00 PM ET", coach: "Marcus Chen", status: "Scheduled" },
  { id: "c2", topic: "Salary negotiation: Vantage Robotics offer", date: "2026-12-12", time: "12:00 PM ET", coach: "Marcus Chen", status: "Scheduled" },
  { id: "c3", topic: "Executive presence", date: "2026-12-03", time: "3:00 PM ET", coach: "Marcus Chen", status: "Completed", actionItems: ["Rewrite 2-minute intro", "Record one practice answer per day", "Prepare 3 board-level questions"] },
  { id: "c4", topic: "STAR stories workshop", date: "2026-11-21", time: "3:00 PM ET", coach: "Marcus Chen", status: "Completed", actionItems: ["Finalize 8 STAR stories", "Quantify outcomes in each"] },
];

export interface Thread {
  id: string;
  subject: string;
  with: string; // team member id
  context?: string;
  unread: number;
  lastMessage: string;
  when: string;
  messages: { id: string; from: "me" | string; text: string; time: string; read?: boolean }[];
}

export const threads: Thread[] = [
  {
    id: "m1",
    subject: "Vantage Robotics offer",
    with: "t1",
    context: "Application · Vantage Robotics",
    unread: 2,
    lastMessage: "Offer letter is in your Offers tab. Deadline is Dec 15.",
    when: "10:42 AM",
    messages: [
      { id: "1", from: "t1", text: "Great news, Daniel! Rachel from Vantage just called. They are extending an offer for VP Operations.", time: "10:30 AM" },
      { id: "2", from: "t1", text: "Offer letter is in your Offers tab. Deadline is Dec 15. I've looped in Marcus for negotiation prep.", time: "10:42 AM" },
    ],
  },
  {
    id: "m2",
    subject: "Kinetic Labs final round prep",
    with: "t2",
    context: "Interview · Kinetic Labs",
    unread: 0,
    lastMessage: "You: Thanks, I'll have the 30-60-90 ready by tomorrow.",
    when: "Yesterday",
    messages: [
      { id: "1", from: "t2", text: "Prep notes are up for Thursday. The board member is ex-McKinsey, so expect structured case questions.", time: "Yesterday, 4:12 PM" },
      { id: "2", from: "me", text: "Thanks, I'll have the 30-60-90 ready by tomorrow.", time: "Yesterday, 5:03 PM", read: true },
    ],
  },
  {
    id: "m3",
    subject: "Holiday schedule & billing",
    with: "t3",
    unread: 0,
    lastMessage: "Your team works through the holidays except Dec 25 and Jan 1.",
    when: "Dec 4",
    messages: [
      { id: "1", from: "me", text: "Will the team keep applying over the holidays?", time: "Dec 4, 9:15 AM", read: true },
      { id: "2", from: "t3", text: "Yes! Your team works through the holidays except Dec 25 and Jan 1. Nothing changes on billing.", time: "Dec 4, 10:01 AM" },
    ],
  },
];

export interface TargetCompany {
  id: string;
  name: string;
  industry: string;
  priority: "High" | "Medium" | "Low";
  contacts: number;
  status: "Researching" | "Outreach sent" | "Replied" | "Meeting set" | "Applied";
  addedBy: "You" | "Team";
}

export const targetCompanies: TargetCompany[] = [
  { id: "tc1", name: "Kinetic Labs", industry: "Technology", priority: "High", contacts: 2, status: "Applied", addedBy: "You" },
  { id: "tc2", name: "Crescent Pharma", industry: "Pharma", priority: "High", contacts: 1, status: "Meeting set", addedBy: "Team" },
  { id: "tc3", name: "Northwind Logistics", industry: "Logistics", priority: "High", contacts: 3, status: "Outreach sent", addedBy: "Team" },
  { id: "tc4", name: "Helios Energy", industry: "Energy", priority: "Medium", contacts: 1, status: "Researching", addedBy: "You" },
  { id: "tc5", name: "Coastal Retail Group", industry: "Retail", priority: "Medium", contacts: 1, status: "Replied", addedBy: "Team" },
  { id: "tc6", name: "Brightline Health", industry: "Healthcare", priority: "Low", contacts: 0, status: "Researching", addedBy: "Team" },
];

export interface OutreachMessage {
  id: string;
  to: string;
  company: string;
  channel: "LinkedIn" | "Email";
  sent: string;
  status: "Sent" | "Opened" | "Replied" | "Meeting";
  template: string;
}

export const outreach: OutreachMessage[] = [
  { id: "o1", to: "Dr. Neil Patel, COO", company: "Crescent Pharma", channel: "LinkedIn", sent: "Nov 10", status: "Meeting", template: "Hiring manager intro" },
  { id: "o2", to: "Grace Liu, CEO", company: "Coastal Retail Group", channel: "Email", sent: "Dec 1", status: "Replied", template: "Executive intro" },
  { id: "o3", to: "Mark Ellison, COO", company: "Northwind Logistics", channel: "LinkedIn", sent: "Dec 6", status: "Opened", template: "Hiring manager intro" },
  { id: "o4", to: "Ana Ruiz, VP Talent", company: "Northwind Logistics", channel: "Email", sent: "Dec 6", status: "Sent", template: "Talent partner intro" },
  { id: "o5", to: "James Ford, CFO", company: "Helios Energy", channel: "LinkedIn", sent: "Dec 7", status: "Sent", template: "Executive intro" },
];

export const partnerIntros = [
  { id: "p1", agency: "Executive Search Partners", focus: "C-suite, Hospitality", introduced: "Nov 18", outcome: "Submitted to Bayview Hospitality", consent: true },
  { id: "p2", agency: "Harbor Talent Group", focus: "Supply chain leadership", introduced: "Nov 29", outcome: "Reviewing profile", consent: true },
  { id: "p3", agency: "Summit Retained Search", focus: "PE-backed operators", introduced: "—", outcome: "Awaiting your consent", consent: false },
];

export interface Offer {
  id: string;
  company: string;
  title: string;
  base: number;
  bonus: string;
  equity: string;
  benefits: string;
  startDate: string;
  deadline: string;
  status: "Received" | "Negotiating" | "Accepted" | "Declined";
  location: string;
}

export const offers: Offer[] = [
  { id: "of1", company: "Vantage Robotics", title: "VP Operations", base: 228000, bonus: "20% target", equity: "0.15% (4-yr vest)", benefits: "Full medical, 401k 4% match, 20 days PTO", startDate: "2027-01-18", deadline: "2026-12-15", status: "Received", location: "Remote (US)" },
];

export const funnelWeekly = [
  { week: "Oct 19", applied: 8, responses: 1, interviews: 0 },
  { week: "Oct 26", applied: 14, responses: 3, interviews: 1 },
  { week: "Nov 2", applied: 12, responses: 4, interviews: 1 },
  { week: "Nov 9", applied: 16, responses: 5, interviews: 2 },
  { week: "Nov 16", applied: 11, responses: 4, interviews: 2 },
  { week: "Nov 23", applied: 9, responses: 3, interviews: 2 },
  { week: "Nov 30", applied: 15, responses: 6, interviews: 3 },
  { week: "Dec 7", applied: 10, responses: 4, interviews: 3 },
];

export const stats = {
  pendingApprovals: pendingJobs.length,
  applicationsSubmitted: 95,
  responses: 30,
  interviewsScheduled: 3,
  offers: 1,
  hoursSaved: 64,
};

export const plans = [
  {
    name: "Basic",
    price: 899,
    tagline: "For focused searches",
    features: ["Dedicated reverse recruiter", "Job matching & applications", "Application tracker", "Monthly check-in with CSM"],
  },
  {
    name: "Standard",
    price: 1499,
    tagline: "Most popular",
    features: ["Everything in Basic", "Certified career coach", "Executive resume & LinkedIn optimization", "Hiring manager outreach", "Interview preparation"],
  },
  {
    name: "Premium",
    price: 2499,
    tagline: "For C-suite searches",
    features: ["Everything in Standard", "Recruiting network introductions (240+ agencies)", "Unlimited coaching sessions", "Negotiation coaching", "Priority support"],
  },
];

export const invoices = [
  { id: "INV-2026-0312", date: "Dec 12, 2026", amount: 1499, status: "Upcoming" },
  { id: "INV-2026-0277", date: "Nov 12, 2026", amount: 1499, status: "Paid" },
  { id: "INV-2026-0231", date: "Oct 12, 2026", amount: 1499, status: "Paid" },
];

export const notifications = [
  { id: "n1", title: "6 jobs waiting for approval", body: "Sarah sent a new batch matching your criteria.", when: "35m", href: "/jobs", unread: true },
  { id: "n2", title: "Offer received", body: "Vantage Robotics — VP Operations. Deadline Dec 15.", when: "2h", href: "/offers", unread: true },
  { id: "n3", title: "Document ready for review", body: "Cover Letter — General (v2)", when: "4d", href: "/documents", unread: true },
  { id: "n4", title: "Interview tomorrow", body: "Kinetic Labs final round, 10:00 AM ET", when: "1d", href: "/interviews", unread: false },
];

// ---------- Staff console ----------

export interface StaffClient {
  id: string;
  name: string;
  title: string;
  plan: "Basic" | "Standard" | "Premium";
  stage: "Onboarding" | "Branding" | "Active search" | "Interviewing" | "Offer" | "Alumni";
  recruiter: string;
  coach: string;
  health: number;
  daysIn: number;
  pendingApprovals: number;
  lastLogin: string;
}

export const staffClients: StaffClient[] = [
  { id: "s1", name: "Daniel Reyes", title: "VP of Operations", plan: "Standard", stage: "Offer", recruiter: "Sarah Mitchell", coach: "Marcus Chen", health: 92, daysIn: 57, pendingApprovals: 6, lastLogin: "Today" },
  { id: "s2", name: "Alicia Moreno", title: "Chief Marketing Officer", plan: "Premium", stage: "Interviewing", recruiter: "Sarah Mitchell", coach: "Marcus Chen", health: 84, daysIn: 41, pendingApprovals: 2, lastLogin: "Yesterday" },
  { id: "s3", name: "Kevin Brooks", title: "Director of Engineering", plan: "Basic", stage: "Active search", recruiter: "James Ortega", coach: "—", health: 58, daysIn: 73, pendingApprovals: 14, lastLogin: "6 days ago" },
  { id: "s4", name: "Natalie Wu", title: "VP Finance", plan: "Standard", stage: "Branding", recruiter: "James Ortega", coach: "Lena Fischer", health: 76, daysIn: 9, pendingApprovals: 0, lastLogin: "Today" },
  { id: "s5", name: "Robert Hayes", title: "COO", plan: "Premium", stage: "Onboarding", recruiter: "Unassigned", coach: "Unassigned", health: 70, daysIn: 2, pendingApprovals: 0, lastLogin: "Today" },
  { id: "s6", name: "Monica Patel", title: "VP Product", plan: "Standard", stage: "Active search", recruiter: "Sarah Mitchell", coach: "Lena Fischer", health: 41, daysIn: 128, pendingApprovals: 9, lastLogin: "11 days ago" },
  { id: "s7", name: "Greg Thompson", title: "SVP Sales", plan: "Premium", stage: "Alumni", recruiter: "James Ortega", coach: "Marcus Chen", health: 100, daysIn: 96, pendingApprovals: 0, lastLogin: "3 weeks ago" },
];

export const staffTasks = [
  { id: "st1", title: "Assign recruiter & coach to Robert Hayes", due: "Today", priority: "High", sla: "Onboarding < 1 day" },
  { id: "st2", title: "First jobs to approval queue: Natalie Wu", due: "Dec 10", priority: "Medium", sla: "3 business days" },
  { id: "st3", title: "Follow up: Kevin Brooks has 14 approvals pending > 3 days", due: "Today", priority: "High", sla: "Health signal" },
  { id: "st4", title: "Check in with Monica Patel (no login 11 days)", due: "Overdue", priority: "High", sla: "Health signal" },
  { id: "st5", title: "Negotiation prep for Daniel Reyes", due: "Dec 12", priority: "Medium", sla: "Offer stage" },
];

export const recruiterWorkload = [
  { name: "Sarah Mitchell", clients: 14, capacity: 15 },
  { name: "James Ortega", clients: 11, capacity: 15 },
  { name: "Dana Whitfield", clients: 7, capacity: 12 },
];
