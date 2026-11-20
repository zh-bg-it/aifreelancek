export type GuideCategory =
  | 'Win the pitch'
  | 'Price it'
  | 'Get paid'
  | 'Run the work'
  | 'Tools';

export interface GuideItem {
  id: string;
  title: string;
  category: GuideCategory;
  meta: string;
  url: string;
  readTime: string;
  summary: string;
  takeaway: string;
  samplePromptLabel: string;
  samplePrompt: string;
}

export type PromptStageId = 'discovery' | 'proposal' | 'pricing' | 'followup';

export interface PromptStage {
  id: PromptStageId;
  index: string;
  label: string;
  headlineLead: string;
  headlineEmphasis: string;
  promptTag: string;
  description: string;
  whyItWorks: string[];
}

export interface CaseMilestone {
  id: string;
  step: string;
  title: string;
  metricA: string;
  metricB: string;
  metricC: string;
  outcome: string;
  outcomeTone: 'neutral' | 'negative' | 'positive';
  detail: string;
  quoteExcerpt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  'Win the pitch',
  'Price it',
  'Get paid',
  'Run the work',
  'Tools',
];

export const GUIDES: GuideItem[] = [
  {
    id: 'complete-guide',
    title: 'AI for Freelancers: The Complete Guide',
    category: 'Win the pitch',
    meta: 'Pillar guide',
    url: 'https://aifreelancekit.com/ai-for-freelancers/',
    readTime: '14 min read',
    summary:
      'Where AI genuinely saves hours across client acquisition, scoping, and delivery—and the parts of client work you should still write by hand.',
    takeaway: 'Use AI to strip out fluff and structure constraints, never to fake expertise you do not have.',
    samplePromptLabel: 'Client brief audit',
    samplePrompt:
      'Read this client brief and list: (1) the real business problem underneath their deliverable request, (2) three ambiguities that could cause scope creep, and (3) two clarifying questions I should ask before quoting.\n\nBRIEF:\n[paste brief here]',
  },
  {
    id: 'proposal-prompts',
    title: '7 Proposal Prompts That Win Clients',
    category: 'Win the pitch',
    meta: '7 prompts',
    url: 'https://aifreelancekit.com/ai-prompts-for-freelance-proposal-writing/',
    readTime: '10 min read',
    summary:
      'One real SaaS blog job post rewritten section by section—from a 40-word opening that gets read to a scope paragraph that prevents unpaid extras.',
    takeaway: 'Never open with "I am a freelancer with X years of experience." Name their product and problem in line one.',
    samplePromptLabel: 'Two-line proposal opening',
    samplePrompt:
      'Read this job post. Write two opening lines for a proposal. Line 1: name the client’s product and the specific problem they described, using their own words. Line 2: state the result I can deliver in one sentence. No greeting, no "I am a", no compliments. Maximum 40 words total.\n\nJOB POST:\n[paste here]',
  },
  {
    id: 'proposal-generators',
    title: 'Best AI Proposal Generators Compared',
    category: 'Win the pitch',
    meta: '4 tested',
    url: 'https://aifreelancekit.com/best-ai-proposal-generators/',
    readTime: '9 min read',
    summary:
      'Four dedicated proposal tools run on the same live client brief to see whether paid templates beat a well-constrained plain-text prompt.',
    takeaway: 'Most dedicated proposal generators inflate word count by 2x. Short, plain-text emails win more replies.',
    samplePromptLabel: 'Cut proposal bloat by 50%',
    samplePrompt:
      'Rewrite this draft proposal to half its current length. Keep every specific deliverable, timeline, and client detail. Delete all filler phrases, vague adjectives, and generic enthusiasm.\n\nDRAFT:\n[paste draft]',
  },
  {
    id: 'upwork-cover-letters',
    title: 'Upwork Cover Letters for Beginners',
    category: 'Win the pitch',
    meta: 'First client',
    url: 'https://aifreelancekit.com/ai-prompts-for-upwork-cover-letter/',
    readTime: '8 min read',
    summary:
      'How to earn replies without a 50-review history by leading with a concrete 2-minute sample insight instead of apologizing for being new.',
    takeaway: 'Upwork clients only see the first two lines in their inbox preview. Put proof there, not a greeting.',
    samplePromptLabel: 'Upwork 2-line preview hook',
    samplePrompt:
      'Turn this Upwork job post into a 2-sentence opening that fits under 220 characters. Mention one specific detail from the post and propose one immediate next step. No "Dear Hiring Manager".\n\nJOB POST:\n[paste here]',
  },
  {
    id: 'designer-bio',
    title: 'Prompts for a Freelance Designer Bio',
    category: 'Win the pitch',
    meta: 'One page',
    url: 'https://aifreelancekit.com/ai-prompts-for-designer-bio/',
    readTime: '7 min read',
    summary:
      'Replace vague "passionate creative" portfolio bios with a clear, one-page positioning statement built around the clients you actually want.',
    takeaway: 'Buyers scan your bio to answer two questions: have you solved my problem before, and are you easy to work with?',
    samplePromptLabel: 'Plain-English designer bio',
    samplePrompt:
      'Write a 90-word bio for a freelance designer. Include: the exact type of product I design, 2 concrete client outcomes from my notes below, and how engagements start. Ban the words: passionate, pixel-perfect, seamless, elevate.\n\nNOTES:\n[paste notes]',
  },
  {
    id: 'discovery-call',
    title: 'Discovery Call: The 18-Minute Script',
    category: 'Win the pitch',
    meta: '18 minutes',
    url: 'https://aifreelancekit.com/ai-prompts-for-discovery-call/',
    readTime: '11 min read',
    summary:
      'A structured 18-minute call guide that uncovers budget, decision-makers, and hidden risks without feeling like a scripted sales pitch.',
    takeaway: 'End every discovery call by summarizing the deliverable and asking what would make the project fail.',
    samplePromptLabel: 'Pre-call discovery brief',
    samplePrompt:
      'I have an 18-minute discovery call for this project. Give me 5 sharp, non-salesy questions to uncover: true deadline, approval chain, what they tried before, and budget comfort zone.\n\nPROJECT:\n[paste job summary]',
  },
  {
    id: 'pricing-quote',
    title: 'Pricing: Quote Without Fear',
    category: 'Price it',
    meta: '3 quote formats',
    url: 'https://aifreelancekit.com/ai-prompts-for-freelance-pricing/',
    readTime: '12 min read',
    summary:
      'How to move off hourly estimates that invite micromanagement and present a clean fixed-fee package clients approve without haggling.',
    takeaway: 'When hours appear on the quote, clients debate hours. When deliverables and dates appear, clients decide yes or no.',
    samplePromptLabel: 'Fixed-fee package quote',
    samplePrompt:
      'Rewrite this hourly estimate as a fixed-fee package quote under 120 words. State total price, exact deliverables, number of revision rounds, delivery date, and 50% deposit / 50% on delivery terms. Remove all hourly numbers.\n\nSCOPE:\n[paste scope and price]',
  },
  {
    id: 'raising-rates',
    title: 'Raising Rates with Existing Clients',
    category: 'Price it',
    meta: 'Word for word',
    url: 'https://aifreelancekit.com/ai-prompts-for-raising-rates/',
    readTime: '8 min read',
    summary:
      'Calm, zero-apology email templates for increasing retainer or project rates with 30 days notice while giving loyal clients clear options.',
    takeaway: 'State the new rate and effective date in paragraph one. Over-explaining sounds like you are asking for permission.',
    samplePromptLabel: '30-day rate increase notice',
    samplePrompt:
      'Draft a respectful, matter-of-fact email to an existing client increasing my rate from [old rate] to [new rate] starting [date]. Give 30 days notice, mention one recent win we shipped together, and offer a smaller scope option if their budget is fixed. Under 110 words.',
  },
  {
    id: 'negotiation-scripts',
    title: 'Negotiation Scripts: 5 Attacks, 5 Counters',
    category: 'Price it',
    meta: '5 + 5',
    url: 'https://aifreelancekit.com/ai-prompts-for-freelance-negotiation/',
    readTime: '10 min read',
    summary:
      'Exact responses when a client says "your quote is too high", asks for free test work, or promises future exposure in exchange for a discount.',
    takeaway: 'Never lower the price without removing something from the scope. Price and scope move together.',
    samplePromptLabel: 'Scope-trade counter response',
    samplePrompt:
      'The client replied: "[paste pushback]". Write a calm, collaborative 3-sentence response that holds my original price for the full scope, and offers a lighter version at their target budget by removing one concrete deliverable.',
  },
  {
    id: 'client-follow-up',
    title: 'Client Follow-Up That Gets Replies',
    category: 'Get paid',
    meta: '5 templates',
    url: 'https://aifreelancekit.com/ai-prompts-for-client-follow-up/',
    readTime: '7 min read',
    summary:
      'Five short follow-up emails for silent leads that never say "just checking in" and make replying effortless—even if the answer is no.',
    takeaway: 'Give a quiet prospect permission to close the loop. "Should I close this file?" gets more replies than "bumping this".',
    samplePromptLabel: 'Day-5 no-pressure follow-up',
    samplePrompt:
      'Write a 3-sentence follow-up email 5 days after sending a proposal for [project]. Do not use "just checking in" or "touching base". Ask one concrete yes/no question about timeline so they can reply in 5 seconds.',
  },
  {
    id: 'unpaid-invoices',
    title: 'Unpaid Invoices: The 4-Email Ladder',
    category: 'Get paid',
    meta: '21 days',
    url: 'https://aifreelancekit.com/ai-prompts-for-unpaid-invoices/',
    readTime: '9 min read',
    summary:
      'A calm, firm escalation sequence for Day 1, Day 7, Day 14, and Day 21 overdue invoices that gets bills paid without burning good relationships.',
    takeaway: 'Assume administrative delay on Day 1 and Day 7. Pause new deliverables cleanly on Day 14.',
    samplePromptLabel: 'Day-7 overdue invoice reminder',
    samplePrompt:
      'Write a polite, direct Day-7 overdue invoice email for invoice #[number] ($[amount], due [date]). Keep it under 65 words, include the payment link placeholder, and ask for the expected payout date.',
  },
  {
    id: 'contract-scope',
    title: 'Contract Scope: 12 Clauses',
    category: 'Get paid',
    meta: '12 clauses',
    url: 'https://aifreelancekit.com/ai-prompts-for-contract-scope/',
    readTime: '11 min read',
    summary:
      'Plain-English scope, revision cap, kill-fee, and pause clauses that protect both sides without reading like intimidating legalese.',
    takeaway: 'Define what counts as one revision round and what happens when client feedback stalls for more than 10 days.',
    samplePromptLabel: 'Plain-English change order',
    samplePrompt:
      'A client asked to add [extra request] mid-project. Write a friendly 4-sentence email confirming I can add it, stating the extra fee ($[amount]) and timeline impact, and asking for a quick "approved" reply before I begin.',
  },
  {
    id: 'onboarding-sequence',
    title: 'The First 30 Days: Onboarding Sequence',
    category: 'Run the work',
    meta: '30 days',
    url: 'https://aifreelancekit.com/first-30-days-client-onboarding/',
    readTime: '10 min read',
    summary:
      'The kickoff email, asset checklist, and weekly Friday status update format that turn nervous first-time clients into repeat retainers.',
    takeaway: 'Send a 4-bullet update every Friday before the client has to ask how things are going.',
    samplePromptLabel: 'Friday client status update',
    samplePrompt:
      'Turn these messy work notes into a crisp Friday client update with 3 sections: Shipped this week, Needs your review (with exact deadline), and Up next. Maximum 120 words.\n\nNOTES:\n[paste notes]',
  },
  {
    id: 'three-emails-decoded',
    title: 'Three Client Emails, Decoded',
    category: 'Run the work',
    meta: 'Case notes',
    url: 'https://aifreelancekit.com/three-client-emails-decoded/',
    readTime: '6 min read',
    summary:
      'Real subtext behind common client emails ("Can we hop on a quick call?", "Love it, just one small tweak") and how to answer calmly.',
    takeaway: 'Translate vague feedback into specific choices so you never redo a deliverable twice.',
    samplePromptLabel: 'Decode vague client feedback',
    samplePrompt:
      'Read this vague client feedback email. Identify what they are actually worried about, then draft a 3-sentence reply asking 2 specific A-or-B questions so I can revise accurately on the first try.\n\nEMAIL:\n[paste email]',
  },
  {
    id: 'prompt-graveyard',
    title: 'The Prompt Graveyard: Five I Deleted',
    category: 'Run the work',
    meta: 'Field log',
    url: 'https://aifreelancekit.com/prompt-graveyard/',
    readTime: '7 min read',
    summary:
      'Five popular freelance prompts that looked impressive on paper, failed on live client work, and were cut from the kit completely.',
    takeaway: 'Any prompt that asks AI to "act as a world-class expert" produces generic fluff clients spot immediately.',
    samplePromptLabel: 'De-robotize an AI draft',
    samplePrompt:
      'Edit this message so it sounds like a busy, experienced human freelancer writing a plain email. Remove hype words, em-dash piles, bulleted summaries, and robotic transitions. Keep sentences short and direct.\n\nDRAFT:\n[paste draft]',
  },
  {
    id: 'best-ai-tools-2026',
    title: 'Best AI Tools for Freelancers in 2026',
    category: 'Tools',
    meta: 'Full toolkit',
    url: 'https://aifreelancekit.com/best-ai-tools-for-freelancers/',
    readTime: '13 min read',
    summary:
      'An honest, subscription-minimal stack tested on actual paid deliverables—covering writing, research, transcription, and invoicing.',
    takeaway: 'Most solo freelancers only need one frontier chat model plus clean meeting transcription. Skip redundant wrappers.',
    samplePromptLabel: 'Stack audit prompt',
    samplePrompt:
      'Here are the software subscriptions I pay for as a solo freelancer: [list tools + monthly costs]. Identify overlapping capabilities and suggest a lean stack under $50/month.',
  },
  {
    id: 'jasper-copyai-chatgpt',
    title: 'Jasper vs Copy.ai vs ChatGPT',
    category: 'Tools',
    meta: '1 brief, 3 drafts',
    url: 'https://aifreelancekit.com/jasper-vs-copy-ai-vs-chatgpt-for-freelancers/',
    readTime: '9 min read',
    summary:
      'The exact same B2B SaaS brief fed into three tools side by side, scored on editing time required before a client would actually approve it.',
    takeaway: 'Measure AI writing tools by minutes spent fixing the draft, not how fast the first draft appears.',
    samplePromptLabel: 'Voice-matched draft brief',
    samplePrompt:
      'Before writing, analyze the 2 writing samples below for sentence length, tone, and vocabulary. Then draft [deliverable] matching that exact cadence without clichés.\n\nSAMPLES:\n[paste 2 paragraphs]',
  },
  {
    id: 'design-tools-test',
    title: 'Design Tools: A 7-Day Brand Test',
    category: 'Tools',
    meta: '7 days',
    url: 'https://aifreelancekit.com/best-ai-tools-for-freelance-designers/',
    readTime: '10 min read',
    summary:
      'A real week-long brand identity sprint testing where AI accelerates moodboards and copy layout—and where manual typography still wins.',
    takeaway: 'Use AI for rapid conceptual exploration in hours 1–3, then move into real vector and grid systems immediately.',
    samplePromptLabel: 'Design rationale for client deck',
    samplePrompt:
      'Turn these design decisions into a clear 4-sentence rationale for a non-designer founder. Connect each visual choice directly to their customer trust or conversion goal.\n\nDECISIONS:\n[paste notes]',
  },
  {
    id: 'ai-agents-test',
    title: 'AI Agents: 3 Tested on One Real Job',
    category: 'Tools',
    meta: '3 agents',
    url: 'https://aifreelancekit.com/ai-agents-for-freelancers/',
    readTime: '11 min read',
    summary:
      'Three autonomous workflow agents given the same research and outreach task—with timestamps, failure points, and actual time saved.',
    takeaway: 'Keep a human checkpoint before anything touches a client inbox. Automation belongs in research and prep.',
    samplePromptLabel: 'Pre-outreach prospect research',
    samplePrompt:
      'Summarize this company’s website and recent blog posts into 4 bullets: (1) who buys their product, (2) how they price it, (3) one gap in their current content or UX, and (4) the exact words they use to describe their audience.\n\nSOURCE TEXT:\n[paste text]',
  },
];

export const PROMPT_STAGES: PromptStage[] = [
  {
    id: 'discovery',
    index: '01',
    label: 'Discovery',
    headlineLead: 'Spot the risk',
    headlineEmphasis: 'before you quote',
    promptTag: 'discovery · pre-call prep',
    description:
      'Turn a messy client brief into five sharp questions that uncover real budget, approval bottlenecks, and hidden scope before you commit.',
    whyItWorks: [
      'Separates the deliverable requested from the underlying business problem.',
      'Surfaces revision and stakeholder risks before a price is on the table.',
      'Keeps the call under 18 minutes so you sound like a peer, not an interviewee.',
    ],
  },
  {
    id: 'proposal',
    index: '02',
    label: 'Proposal',
    headlineLead: 'Use',
    headlineEmphasis: 'their words',
    promptTag: 'proposal · two-line opening',
    description:
      'Clients skim the first two lines in their inbox preview. Mirror their exact phrasing and skip the generic biography.',
    whyItWorks: [
      'Bans "I am a freelancer" and hollow compliments that trigger instant archive.',
      '40-word hard ceiling forces clarity and fits cleanly above the inbox fold.',
      'Names their product and specific pain point so it clearly cannot be mass-sent.',
    ],
  },
  {
    id: 'pricing',
    index: '03',
    label: 'Pricing',
    headlineLead: 'Quote the package,',
    headlineEmphasis: 'not your hours',
    promptTag: 'pricing · fixed-fee quote',
    description:
      'Convert an hourly estimate into a clear fixed package with deliverables, revision caps, and 50/50 payment milestones.',
    whyItWorks: [
      'Removes hourly line items that invite clients to negotiate your speed.',
      'Locks two revision rounds and delivery dates right inside the quote.',
      'Establishes a 50% kickoff deposit as standard procedure, not a special ask.',
    ],
  },
  {
    id: 'followup',
    index: '04',
    label: 'Follow-up',
    headlineLead: 'Make saying yes',
    headlineEmphasis: '(or no) easy',
    promptTag: 'follow-up · day-5 nudge',
    description:
      'Replace awkward "just checking in" emails with a calm, three-sentence note that restarts stalled decisions.',
    whyItWorks: [
      'Eliminates needy phrasing ("touching base", "bumping this to the top").',
      'Offers an easy out, which paradoxically increases honest replies.',
      'Re-anchors on the client’s target launch date rather than your own schedule.',
    ],
  },
];

export const CASE_STUDY_MILESTONES: CaseMilestone[] = [
  {
    id: 'job-post',
    step: '01',
    title: 'The job post',
    metricA: 'SaaS blog',
    metricB: '4 posts / month',
    metricC: 'Titles requested',
    outcome: 'Read carefully',
    outcomeTone: 'neutral',
    detail:
      'A B2B software founder posted looking for four technical blog posts per month and asked applicants to include two sample titles. Most applicants ignored the prompt and pasted generic portfolios.',
  },
  {
    id: 'generic-proposal',
    step: '02',
    title: 'Generic proposal (control test)',
    metricA: '90 words',
    metricB: 'No product named',
    metricC: 'No scope',
    outcome: 'Ignored',
    outcomeTone: 'negative',
    detail:
      'Standard opener ("Hi! I am a SaaS writer with 5+ years of experience...") with three unrelated links. Zero reply—it looked identical to forty other pitches.',
  },
  {
    id: 'two-line-opening',
    step: '03',
    title: 'Two-line opening',
    metricA: 'Their words',
    metricB: '40 words',
    metricC: 'No greeting',
    outcome: 'Replied in 3h',
    outcomeTone: 'positive',
    detail:
      'Named their onboarding churn problem using the exact phrase from the job post, followed by two tailored article angles and a one-sentence result.',
  },
  {
    id: 'quote-hourly',
    step: '04',
    title: 'Quote A · hourly estimate',
    metricA: '$480–600',
    metricB: '16–20 hours',
    metricC: '1 day debate',
    outcome: 'Negotiated down',
    outcomeTone: 'negative',
    detail:
      'Listing "$30/hr × 16–20 hours" immediately pulled the client into debating how long research should take and whether outlines counted as billable time.',
  },
  {
    id: 'quote-fixed',
    step: '05',
    title: 'Quote B · fixed package',
    metricA: '$900 fixed',
    metricB: '12 days',
    metricC: '4 hours to yes',
    outcome: 'Won at +50%',
    outcomeTone: 'positive',
    detail:
      'No hours appeared anywhere on the page, so there was zero debate about hours. The founder approved the fixed package in four hours.',
    quoteExcerpt:
      '“The package is $900: four posts, research, two revision rounds, delivered in 12 days. Fifty percent to start, fifty percent on delivery.”',
  },
  {
    id: 'change-order',
    step: '06',
    title: 'Mid-project change order',
    metricA: '+1 extra post',
    metricB: '+$225',
    metricC: 'Same timeline',
    outcome: 'Accepted',
    outcomeTone: 'positive',
    detail:
      'Because the original package explicitly stated four posts, adding a fifth product-launch post took one calm 4-sentence email instead of awkward free work.',
  },
  {
    id: 'deposit',
    step: '07',
    title: 'Kickoff deposit',
    metricA: '50% upfront',
    metricB: 'Same day',
    metricC: 'New client',
    outcome: 'Paid',
    outcomeTone: 'positive',
    detail:
      'Invoice went out with the kickoff email. Client paid $450 before research started—confirming budget and commitment on day one.',
  },
  {
    id: 'final-files',
    step: '08',
    title: 'Final delivery',
    metricA: 'Day 12',
    metricB: 'One approval each',
    metricC: 'Google Docs',
    outcome: 'Delivered',
    outcomeTone: 'positive',
    detail:
      'All five posts delivered on schedule with one round of consolidated edits per draft, keeping total production time cleanly inside margin.',
  },
  {
    id: 'invoice-ladder',
    step: '09',
    title: 'Final invoice & ladder',
    metricA: 'Day 1 sent',
    metricB: 'Day 7 · 14 · 21',
    metricC: '4 templates ready',
    outcome: 'Paid on Day 3',
    outcomeTone: 'positive',
    detail:
      'With the 4-email overdue ladder already prepared, there was zero guesswork. The remaining $675 cleared on Day 3 without needing escalation.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'really-free',
    question: 'Are these prompts really free—what is the catch?',
    answer:
      'Yes. Every prompt on the site copies free with no email gate, no account, and no upsell course. The site earns modest revenue only when you click an affiliate link inside the tool reviews—and affiliate programs never change which tools get recommended.',
  },
  {
    id: 'which-tool',
    question: 'Which AI model do I need to use these prompts?',
    answer:
      'Any current general-purpose model works—ChatGPT, Claude, or Gemini on their free or standard plans. You do not need a specialized $49/month proposal app; the constraints inside the prompt do 90% of the work.',
  },
  {
    id: 'no-clients',
    question: 'I have no clients yet. Where should I start?',
    answer:
      'Skip tool comparisons and start directly with the Two-Line Proposal Opening in the workbench above, then read "Upwork Cover Letters for Beginners" and "Pricing: Quote Without Fear". Send five tailored two-line openings before tweaking your portfolio.',
  },
  {
    id: 'will-clients-know',
    question: 'Will clients know I used AI to draft my pitch?',
    answer:
      'Only if you paste raw AI output untouched. Every prompt here explicitly bans corporate filler, greetings, and hype adjectives—and you should still spend 60 seconds swapping in one real detail from your own experience before hitting send.',
  },
];
