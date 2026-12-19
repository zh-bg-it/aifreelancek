import { MONEY_PAGE_ARTICLES } from './moneyPages';

export interface GuidePromptBlock {
  label: string;
  whenToUse: string;
  prompt: string;
}

export interface GuideArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: Array<{
    lead: string;
    text: string;
  }>;
}

export interface GuideReferenceTable {
  heading: string;
  caption?: string;
  columns: string[];
  rows: string[][];
  /** Optional outbound links, keyed by exact cell text (e.g. a tool name -> its official pricing page). */
  links?: Record<string, string>;
}

export interface GuideArticleFaq {
  question: string;
  answer: string;
}

export interface GuideRelatedLink {
  slug: string;
  anchor: string;
  note: string;
}

export interface GuideArticleDetail {
  id: string;
  updated: string;
  contextHeading: string;
  contextParagraphs: string[];
  sections?: GuideArticleSection[];
  referenceTable?: GuideReferenceTable;
  beforeExample: {
    label: string;
    text: string;
    whyItFails: string;
  };
  afterExample: {
    label: string;
    text: string;
    whyItWins: string;
  };
  promptsHeading?: string;
  promptsSubheading?: string;
  copyLabel?: string;
  prompts: GuidePromptBlock[];
  faqs?: GuideArticleFaq[];
  relatedGuides?: GuideRelatedLink[];
  fieldChecklist: string[];
}

export const GUIDE_ARTICLES: Record<string, GuideArticleDetail> = {
  ...MONEY_PAGE_ARTICLES,
  'complete-guide': {
    id: 'complete-guide',
    updated: 'November 2026',
    contextHeading: 'Where AI actually saves billable hours—and where it costs you clients',
    contextParagraphs: [
      'Freelancers who try AI on client work usually get pushed toward two bad extremes: automating entire client threads with stiff templates, or avoiding AI altogether out of fear of sounding robotic. Working solo pros who keep repeat retainers sit squarely in the middle.',
      'Use AI as a strict editor and structural assistant: stripping filler from proposals, stress-testing scope gaps before you quote, and summarizing messy discovery call transcripts. Keep human judgment on strategy, pricing trade-offs, and the final two-minute voice edit before anything reaches a client inbox.',
    ],
    beforeExample: {
      label: 'Unconstrained prompt',
      text: '“Write a freelance proposal for a SaaS company needing blog posts. Make it persuasive and professional.”',
      whyItFails: 'Produces 300 words of inflated enthusiasm (“thrilled to partner”, “elevate your brand”) that buyers archive in two seconds.',
    },
    afterExample: {
      label: 'Constrained field prompt',
      text: '“Read this brief. List the 3 scope ambiguities that could trigger unpaid revisions, then draft a 2-sentence opening using only the client’s own vocabulary. Ban greetings and adjectives.”',
      whyItWins: 'Forces precision, surfaces project risk early, and outputs a clean draft you can personalize in 45 seconds.',
    },
    prompts: [
      {
        label: '01. Client brief risk audit',
        whenToUse: 'Run this before writing a single word of a proposal or quote.',
        prompt:
          'Read this client brief and give me 3 short lists:\n1. The real business problem underneath their deliverable request.\n2. Three missing details or ambiguities that could cause unpaid scope creep.\n3. Two calm, peer-level clarifying questions I should ask before quoting.\n\nBRIEF:\n[paste brief here]',
      },
      {
        label: '02. Human voice editor',
        whenToUse: 'Run this on any AI-assisted email before you hit send.',
        prompt:
          'Edit this draft so it reads like a calm, experienced solo freelancer writing a plain email to a founder. Cut total word count by 35%. Remove exclamation marks, hype adjectives, and throat-clearing openings.\n\nDRAFT:\n[paste draft here]',
      },
    ],
    relatedGuides: [
      {
        slug: '/jasper-vs-copy-ai-vs-chatgpt-for-freelancers/',
        anchor: 'Copy.ai vs ChatGPT for Freelancers',
        note: 'Which tool fits proposal drafts and which fits client emails.',
      },
      {
        slug: '/ai-prompts-for-unpaid-invoices/',
        anchor: 'AI Prompts for Unpaid Invoices',
        note: 'Calm follow up emails when an invoice is late.',
      },
    ],
    fieldChecklist: [
      'Audit the brief for hidden scope risks before promising a timeline.',
      'Never send raw model output—swap in at least one concrete observation from the client’s actual product.',
      'Keep your paid stack lean: one frontier chat model + clean call transcription covers 90% of solo work.',
    ],
  },
  'proposal-generators': {
    id: 'proposal-generators',
    updated: 'November 2026',
    contextHeading: 'Do dedicated $39/month proposal apps beat a plain-text prompt?',
    contextParagraphs: [
      'Four popular AI proposal generators were tested on the exact same B2B SaaS brief. Every paid wrapper produced handsome multi-page PDF decks—and every single one bloated a 120-word scope into 600+ words of corporate boilerplate.',
      'Founders rarely want a 12-page slide deck for a $900–$5,000 engagement. Plain-text emails with sharp scope bullets get opened faster, forwarded to co-founders more easily, and approved without friction.',
    ],
    beforeExample: {
      label: 'Dedicated generator output',
      text: '“Executive Summary: At [Agency], we leverage cutting-edge methodologies to synergize your digital footprint across key funnel touchpoints…”',
      whyItFails: 'Signals an automated template immediately and buries the actual price and deliverables on page six.',
    },
    afterExample: {
      label: 'Trimmed plain-text email',
      text: '“Scope: 4 researched SaaS articles (1,500 words each), 2 consolidated edit rounds, delivered in Google Docs within 12 days. Package fee: $900 (50% to start, 50% on delivery).”',
      whyItWins: 'Everything a busy buyer needs to approve fits inside one visible viewport on mobile or desktop.',
    },
    referenceTable: {
      heading: 'Proposal tools compared — public prices, December 2026',
      caption:
        'Public list prices checked December 2026. Tools that were not in the editor\'s hands-on test are included for price comparison and described by their public positioning, not by test results.',
      columns: ['Tool', 'Price (Dec 2026)', 'Free plan', 'Best for', 'Kit verdict'],
      rows: [
        [
          'ChatGPT / Claude + kit prompts',
          'Included in a plan you may already have',
          'Free tiers available',
          'Freelancers who want control of tone and length',
          'Start here. Won the same-brief test; the prompts on this site are free.',
        ],
        [
          'GigUp',
          'From $9/mo',
          'No',
          'Finding jobs and drafting in one place',
          'Consider if job-hunting is your bottleneck, not writing.',
        ],
        [
          'ProposalLift',
          '$15/mo',
          '14-day trial',
          'Proposals built from your portfolio',
          'Consider if you have a strong portfolio to mine.',
        ],
        [
          'UpworkScribe',
          'Free / Starter $9/mo',
          '10 proposals/week',
          'Staying inside the Upwork page',
          'Reasonable free starting point.',
        ],
        [
          'Proposal Genie',
          '$4.99/mo',
          '20 proposals',
          'Lowest paid entry',
          'Cheapest way to test the category.',
        ],
        [
          'Upwex',
          '$7.99/mo',
          '7 days / 20 credits',
          'Cover letters + CRM and analytics',
          'Consider if you want .',
        ],
        [
          'Vollna',
          'From $24/mo',
          '14-day trial',
          'High proposal volume with job filters',
          'Built for volume; overkill under ~50 proposals/month.',
        ],
        [
          'Upwork Uma',
          'Included with Upwork',
          '~10 messages/week on Basic',
          'No third-party tool at all',
          'Fine for a first draft; still run the Human Voice Pass.',
        ],
      ],
      links: {
        'ChatGPT / Claude + kit prompts': 'https://chatgpt.com/pricing',
        GigUp: 'https://giguphq.com/',
        ProposalLift: 'https://proposallift.com/pricing',
        UpworkScribe: 'https://www.upworkscribe.com/',
        'Proposal Genie': 'https://www.proposalgenie.ai/#pricing',
        Upwex: 'https://upwex.io/pricing/',
        Vollna: 'https://www.vollna.com/pricing',
      },
    },
    prompts: [
      {
        label: '01. Cut proposal bloat by 50%',
        whenToUse: 'Use whenever a draft or proposal template feels bloated or overly formal.',
        prompt:
          'Rewrite this draft proposal to half its current word count. Preserve every concrete deliverable, date, and number. Delete all mission statements, buzzwords, and generic reassurance.\n\nDRAFT:\n[paste draft]',
      },
    ],
    relatedGuides: [
      {
        slug: '/jasper-vs-copy-ai-vs-chatgpt-for-freelancers/',
        anchor: 'Copy.ai vs ChatGPT for Freelancers',
        note: 'A plain look at the tools behind the drafts.',
      },
    ],
    fieldChecklist: [
      'Reserve visual PDF proposals for $10k+ enterprise retainers where procurement expects a deck.',
      'Test readability on a phone screen—if the buyer has to scroll three times to see what they get, cut half.',
      'Spend subscription budget on one versatile chat model instead of single-purpose proposal wrappers.',
    ],
  },
  'upwork-cover-letters': {
    id: 'upwork-cover-letters',
    updated: 'November 2026',
    contextHeading: 'Winning replies when you have zero platform reviews',
    contextParagraphs: [
      'On Upwork, clients see only the first ~200 characters of your cover letter alongside your bid in the applicant list. Opening with “Hello, I may be new to Upwork, but I am a hard worker…” wastes the only real estate that earns a click.',
      'Instead of apologizing for a fresh profile, prove competence in the first two lines by naming a specific detail from their listing and attaching or describing a 2-minute micro-fix.',
    ],
    beforeExample: {
      label: 'Apologetic beginner opener',
      text: '“Hi! I am new to Upwork so I don’t have reviews yet, but I have great skills and would really appreciate the opportunity to prove myself at a low rate.”',
      whyItFails: 'Centers the pitch on your insecurity instead of the client’s problem, and attracts bargain-hunting clients.',
    },
    afterExample: {
      label: 'Micro-insight opener',
      text: '“Checked your checkout link—your shipping calculator disappears on mobile Safari at step 2. I can patch the responsive CSS and test across iOS/Android in 48 hours; happy to walk through the exact fix.”',
      whyItWins: 'Demonstrates real skill before the client even clicks your profile, making review count secondary.',
    },
    prompts: [
      {
        label: '01. 220-character inbox preview hook',
        whenToUse: 'Draft the opening two lines visible in Upwork’s applicant preview list.',
        prompt:
          'Turn this Upwork job post and my quick observation into a 2-sentence opening strictly under 220 characters. No greeting, no mention of being new, no compliments. Lead with the observation and the exact outcome.\n\nJOB POST:\n[paste post]\n\nMY OBSERVATION:\n[paste 1 real detail you noticed]',
      },
      {
        label: '02. Clarifying question closer',
        whenToUse: 'Add one smart question at the bottom so replying feels natural.',
        prompt:
          'Based on this job post, give me 1 smart, specific technical or business question that shows I read the post carefully and invites a quick 1-line reply.\n\nJOB POST:\n[paste post]',
      },
    ],
    fieldChecklist: [
      'Never mention lacking reviews; let your specificity prove seniority.',
      'Apply within the first 30–60 minutes on jobs with fewer than 15 proposals whenever possible.',
      'Keep total Upwork cover letters between 70 and 120 words.',
    ],
  },
  'designer-bio': {
    id: 'designer-bio',
    updated: 'November 2026',
    contextHeading: 'Replace “passionate pixel-perfect creative” with clear buyer positioning',
    contextParagraphs: [
      'Portfolio bios fail because designers write them for other designers instead of founders or product leads. Buyers scan your About page for three facts: what kind of product you design, what concrete outcome changed after your work, and how an engagement starts.',
      'A one-page bio built from real project notes builds more trust than three paragraphs of design philosophy.',
    ],
    beforeExample: {
      label: 'Cliché design bio',
      text: '“I am a passionate multidisciplinary designer crafting seamless, pixel-perfect digital experiences that elevate brands and delight users.”',
      whyItFails: 'Every single word could describe ten thousand other designers; zero differentiation or proof.',
    },
    afterExample: {
      label: 'Positioning-first bio',
      text: '“I design onboarding flows and marketing sites for early-stage B2B SaaS teams. Recent work cut trial drop-off by 22% for an accounting tool and shipped a full rebrand in three weeks. Projects start with a fixed 10-day sprint.”',
      whyItWins: 'Immediately filters in the exact buyer you want and explains how hiring you works.',
    },
    prompts: [
      {
        label: '01. Plain-English 90-word portfolio bio',
        whenToUse: 'Rewrite your homepage intro, About page, or LinkedIn summary.',
        prompt:
          'Write a 90-word bio for a freelance designer using my notes below. Include: (1) exact client/product niche, (2) two concrete project outcomes, and (3) how new engagements start. Strictly ban: passionate, pixel-perfect, seamless, elevate, craft, guru, holistic.\n\nMY NOTES:\n[paste your niche, 2 projects, and typical starter sprint]',
      },
      {
        label: '02. Short 40-word version for marketplace profiles',
        whenToUse: 'Use for marketplace profiles and your email signature.',
        prompt:
          'Turn my 90-word designer bio below into a 40-word version for a marketplace profile.\nKeep: (1) who I help, (2) one concrete outcome, (3) how a project starts.\nCut adjectives first. Ban: passionate, seamless, pixel-perfect, elevate, guru.\nMY BIO: [paste]',
      },
      {
        label: '03. LinkedIn headline options',
        whenToUse: 'Pick one headline under 120 characters for your LinkedIn profile.',
        prompt:
          'Write 5 LinkedIn headline options under 120 characters for a freelance designer.\nFormat each as: [who I help] + [outcome] + [starter format].\nNo buzzwords: passionate, creative, guru, ninja, rockstar.\nMY NOTES: [niche, 2 project outcomes, starter sprint]',
      },
    ],
    faqs: [
      {
        question: 'How long should a freelance designer bio be?',
        answer:
          '90 words for your About page or homepage intro; 40 words for marketplace profiles. Longer than that and buyers skim past the proof.',
      },
      {
        question: 'Should I list every tool I use?',
        answer:
          'No. Buyers hire outcomes, not software. Name a tool only when the client asked for it by name.',
      },
      {
        question: 'Can I use the same bio on LinkedIn and my portfolio?',
        answer:
          'Use the same positioning, different lengths: headline under 120 characters on LinkedIn, 90 words on your site. Same niche, same proof, same starter format.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-freelance-proposal-writing/',
        anchor: '7 Proposal Prompts That Win Clients',
        note: 'Your bio states the positioning; the proposal proves it on one job.',
      },
      {
        slug: '/ai-prompts-for-upwork-cover-letter/',
        anchor: 'Upwork Cover Letters for Beginners',
        note: 'The first two lines clients read before they ever reach your profile.',
      },
      {
        slug: '/ai-prompts-for-discovery-call/',
        anchor: 'Discovery Call: The 18-Minute Script',
        note: 'Turn a profile view into a scoped, paid first step.',
      },
    ],
    fieldChecklist: [
      'Lead with who you help and what changes—move personal hobbies to the final sentence or remove them.',
      'State your typical starting format (e.g., 2-week sprint, fixed-fee audit) to lower inquiry anxiety.',
      'Read your bio out loud; cut any phrase you would feel awkward saying on a Zoom call.',
    ],
  },
  'discovery-call': {
    id: 'discovery-call',
    updated: 'November 2026',
    contextHeading: 'Run a calm 18-minute call that uncovers budget and hidden risk',
    contextParagraphs: [
      'Unstructured discovery calls wander for 45 minutes and end with “great chat, send us a quote!”—leaving you guessing their budget, deadline, and who actually signs the check.',
      'This 18-minute structure breaks the call into four blocks: 3 minutes context, 7 minutes problem & failure modes, 4 minutes timeline & budget range, and 4 minutes clear next steps.',
    ],
    beforeExample: {
      label: 'Weak discovery question',
      text: '“So… tell me a bit about your company and what you’re looking for?”',
      whyItFails: 'Hands control of the call away and invites a 20-minute company history without surfacing scope constraints.',
    },
    afterExample: {
      label: 'Peer-level risk question',
      text: '“If we finish this in four weeks and it feels like a complete win to your team, what specifically changed—and who else needs to sign off before we ship?”',
      whyItWins: 'Surfaces hidden stakeholders and success metrics in one calm sentence.',
    },
    prompts: [
      {
        label: '01. Pre-call 5-question cheat sheet',
        whenToUse: 'Run 10 minutes before jumping onto a client intro call.',
        prompt:
          'I have an 18-minute discovery call for this freelance project. Give me 5 short, conversational questions (under 18 words each) to uncover: true deadline, approval chain, past attempts, non-negotiable deliverables, and budget range. No pushy sales wording.\n\nPROJECT NOTES:\n[paste brief or email thread]',
      },
      {
        label: '02. Post-call recap email',
        whenToUse: 'Send within 2 hours of hanging up to lock alignment before quoting.',
        prompt:
          'Turn these messy discovery call notes into a crisp 130-word recap email with 3 bullet sections: What we agreed the goal is, Scope & key dates, and Next step (when I will send the fixed quote). Ask them to reply if anything is off.\n\nCALL NOTES:\n[paste raw notes]',
      },
    ],
    fieldChecklist: [
      'Confirm who gives final approval before writing a quote—surprise stakeholders double revision time.',
      'State your rough ballpark range on the call to filter out 5x budget mismatches early.',
      'Send the 130-word recap email the same day while decisions are fresh.',
    ],
  },
  'raising-rates': {
    id: 'raising-rates',
    updated: 'November 2026',
    contextHeading: 'State the new rate and date calmly—never apologize for growing',
    contextParagraphs: [
      'Delaying a rate increase with loyal clients for a full year usually ends in one long, apologetic email blaming inflation or software bills. Over-explaining signals uncertainty and invites negotiation.',
      'A clear rate increase notice takes four sentences: thank them for the partnership, state the new rate and effective date (30 days out), and offer a clean scope adjustment if their budget is fixed.',
    ],
    beforeExample: {
      label: 'Apologetic rate email',
      text: '“Sorry to bring this up! With rising software costs and everything going on, I’m thinking I might need to bump my rate up a little bit next month if that’s okay with you?”',
      whyItFails: 'Frames your rate as a favor you are asking permission for, practically inviting a “no”.',
    },
    afterExample: {
      label: 'Matter-of-fact 30-day notice',
      text: '“Starting December 1, my monthly retainer for four posts is moving from $900 to $1,150. Nothing changes for November, and if you want to keep the budget at $900 we can shift cleanly to three posts per month.”',
      whyItWins: 'Respectful, predictable, zero defensiveness, and gives a budget-constrained client a dignified option.',
    },
    prompts: [
      {
        label: '01. Word-for-word 30-day rate notice',
        whenToUse: 'Send 30 days before your next billing cycle or contract renewal.',
        prompt:
          'Draft a calm, respectful email to an existing client updating my rate from [old rate] to [new rate] effective [date, 30 days out]. Reference one concrete thing we shipped well together, avoid apologetic language, and offer a smaller scope option at their old budget. Under 105 words.',
      },
    ],
    fieldChecklist: [
      'Give existing clients at least 30 days written notice before the new rate applies.',
      'Never ask “is that okay?”—ask “let me know which option works best for next month.”',
      'Always raise rates for new clients first so your pipeline supports the floor.',
    ],
  },
  'negotiation-scripts': {
    id: 'negotiation-scripts',
    updated: 'November 2026',
    contextHeading: 'Price and scope move together—never cut one without trimming the other',
    contextParagraphs: [
      'When a client pushes back with “that’s above our budget,” inexperienced freelancers slash 25% off the price for the exact same deliverables. That teaches the client your initial price was padded.',
      'Every counter-script in this playbook keeps your tone warm and collaborative while holding one simple rule: if the budget drops, one concrete deliverable comes off the table.',
    ],
    beforeExample: {
      label: 'Margin-destroying discount',
      text: '“No worries! I really want to work with you, so I can drop the price from $1,200 down to $850 for everything.”',
      whyItFails: 'Destroys your effective hourly floor and erodes credibility on future quotes.',
    },
    afterExample: {
      label: 'Scope-trade counter',
      text: '“Totally understand working within an $850 cap. To hit $850 without cutting quality, we can ship the core three posts and skip the keyword audit—or keep the full $1,200 package and split it across two months. Which fits better?”',
      whyItWins: 'Treats budget as a shared puzzle instead of an argument, preserving both respect and margin.',
    },
    prompts: [
      {
        label: '01. Scope-trade counter builder',
        whenToUse: 'Use whenever a prospect says your quote is too high or asks for a discount.',
        prompt:
          'A prospect replied to my quote with: "[paste client pushback]". Write a calm, collaborative 3-sentence response that holds my original price ($[price]) for the full scope, and offers a lighter scope at their target budget ($[budget]) by removing [1–2 specific deliverables]. Zero defensiveness.',
      },
      {
        label: '02. Declining unpaid spec/test work',
        whenToUse: 'Respond politely when asked to complete a free sample assignment.',
        prompt:
          'Write a polite, firm 3-sentence email declining a free test project. Explain that I do not do unpaid spec work, and offer a small paid-pilot option ($[pilot fee], credited toward the full project if we move forward). Under 75 words.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-unpaid-invoices/',
        anchor: 'AI Prompts for Unpaid Invoices',
        note: 'Keep the same calm tone when payment is late.',
      },
      {
        slug: '/jasper-vs-copy-ai-vs-chatgpt-for-freelancers/',
        anchor: 'Copy.ai vs ChatGPT for Freelancers',
        note: 'Draft the reply, then edit it in your own voice.',
      },
    ],
    fieldChecklist: [
      'Pause 30 minutes before replying to price pushback so tone stays completely matter-of-fact.',
      'Never negotiate against yourself—wait for a concrete budget number before proposing a lighter scope.',
      'Offer a paid starter sprint instead of free sample work.',
    ],
  },
  'client-follow-up': {
    id: 'client-follow-up',
    updated: 'November 2026',
    contextHeading: 'Stop writing “just checking in”—make replying take five seconds',
    contextParagraphs: [
      'Silent prospects are rarely rejecting you; they are buried in Slack messages and feel mildly guilty about not reading your proposal yet. Phrases like “just circling back” or “bumping this to the top of your inbox” add guilt without adding clarity.',
      'The best follow-ups stay under 50 words and end with an effortless yes/no question—including permission to close the loop.',
    ],
    beforeExample: {
      label: 'Invisible follow-up',
      text: '“Hi Sarah, just checking in to see if you had a chance to review my proposal! Let me know your thoughts whenever you have a moment!”',
      whyItFails: 'Gives the buyer homework (“review and write a thoughtful reply”), so they mark it unread again.',
    },
    afterExample: {
      label: '5-second reply nudge',
      text: '“Hi Sarah—still aiming to publish the first two posts before the May launch, or did priorities shift for Q2? Either way is completely fine, just planning my May calendar.”',
      whyItWins: 'Removes pressure and lets her reply in four words (“Pushed to June, sorry!” or “Yes, let’s start Monday”).',
    },
    prompts: [
      {
        label: '01. Day-5 calm follow-up',
        whenToUse: 'Send 4–5 business days after a proposal goes quiet.',
        prompt:
          'Write a 3-sentence follow-up email 5 days after sending a proposal for [project]. Ban "just checking in", "touching base", and "bumping this". Reference their launch or deadline and ask one simple yes/no question so they can reply in 5 seconds.',
      },
      {
        label: '02. Day-14 polite close-the-loop note',
        whenToUse: 'Send after two unanswered follow-ups to trigger an honest reply or cleanly move on.',
        prompt:
          'Write a 2-sentence close-the-loop email for a prospect who hasn’t replied in 14 days about [project]. Tell them I’ll assume timing shifted and close their slot for this month—and they can reply anytime if it comes back up. Warm, zero passive-aggression, under 45 words.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-unpaid-invoices/',
        anchor: 'AI Prompts for Unpaid Invoices',
        note: 'When the follow up is about money, not the project.',
      },
    ],
    fieldChecklist: [
      'Space follow-ups cleanly: Day 4, Day 10, Day 18—then archive without chasing.',
      'Always reply inside the original email thread so context sits right below.',
      'Give permission to say “not now”—it earns more honest answers than urgency tricks.',
    ],
  },
  'onboarding-sequence': {
    id: 'onboarding-sequence',
    updated: 'November 2026',
    contextHeading: 'The first 30 days decide whether a one-off project becomes a retainer',
    contextParagraphs: [
      'Client anxiety peaks right after they pay the kickoff deposit: “Did I pick the right freelancer? Is anything happening?” Going quiet for nine days while you work creates buyer’s remorse even when the final deliverable is strong.',
      'A simple kickoff checklist on Day 1 plus a 4-bullet Friday status email removes that anxiety and makes your solo process feel calmer than agencies charging 3x your rate.',
    ],
    beforeExample: {
      label: 'Silent delivery',
      text: 'Pay deposit on Monday → zero updates for 11 days → drop a Google Doc link on Day 12.',
      whyItFails: 'Leaves the client anxious and increases the odds of a startled, defensive revision round.',
    },
    afterExample: {
      label: 'Predictable Friday rhythm',
      text: '“Friday update — Shipped: Outlines for posts 1 & 2. Needs your review by Tuesday 3pm: angle choice on Post 2 (link). Next week: Full drafts for Posts 1–2.”',
      whyItWins: 'Takes 3 minutes to write and makes the client feel completely taken care of.',
    },
    prompts: [
      {
        label: '01. Day-1 kickoff & asset checklist email',
        whenToUse: 'Send within 2 hours of receiving the kickoff deposit.',
        prompt:
          'Write a crisp, reassuring Day-1 kickoff email for a new client on [project]. Include: (1) confirmation deposit received, (2) 3 exact items/logins I need from them to start, (3) exact date they will see the first milestone, and (4) note that I send a short update every Friday. Under 130 words.',
      },
      {
        label: '02. 3-minute Friday status update',
        whenToUse: 'Send every Friday afternoon before the client has to ask.',
        prompt:
          'Turn these messy work notes into a crisp Friday client update with 3 clean headings: Shipped this week, Needs your input (with exact date), and Up next week. Maximum 110 words, calm tone.\n\nWORK NOTES:\n[paste notes]',
      },
    ],
    fieldChecklist: [
      'Put every client asset and deliverable in one shared folder from Day 1.',
      'Never end an update with vague “let me know what you think”—give a specific review deadline.',
      'On Day 25, propose the next month’s package while recent wins are visible.',
    ],
  },
  'three-emails-decoded': {
    id: 'three-emails-decoded',
    updated: 'November 2026',
    contextHeading: 'Translating vague client emails into calm, specific decisions',
    contextParagraphs: [
      'Client emails like “Can we hop on a quick call?”, “Love the direction, just make it pop more”, or “My co-founder had a few thoughts” rarely mean disaster—they usually mean the client doesn’t have the vocabulary to describe a specific concern.',
      'Responding with two concrete A-or-B options turns vague discomfort into an actionable 5-minute fix.',
    ],
    beforeExample: {
      label: 'Guessing at vague feedback',
      text: '“Sure, I’ll redo the whole layout to make it pop more and send a new version tomorrow!”',
      whyItFails: 'Wastes hours guessing what “pop” means and often creates a second missed draft.',
    },
    afterExample: {
      label: 'Targeted A-or-B clarification',
      text: '“Glad the structure works! When you say make it pop, are we aiming for (A) stronger visual contrast on the headline and CTA, or (B) punchier, shorter copy? Let me know A or B and I’ll turn it around by Thursday.”',
      whyItWins: 'Protects your time, guides the client gently, and nails the revision on the first pass.',
    },
    prompts: [
      {
        label: '01. Vague feedback decoder',
        whenToUse: 'Paste confusing or tense client emails before replying.',
        prompt:
          'Read this client email. First, tell me in 2 sentences what the client is most likely worried about underneath their wording. Second, draft a calm 3-sentence reply that asks 2 concrete A-or-B questions so I can revise accurately on the first try.\n\nCLIENT EMAIL:\n[paste email]',
      },
    ],
    fieldChecklist: [
      'When a client asks for a “quick call”, ask for 2 bullets ahead of time so you come prepared.',
      'Summarize verbal call feedback in a 3-bullet email before starting revisions.',
      'Stay curious instead of defensive—clarity always beats arguing over taste.',
    ],
  },
  'prompt-graveyard': {
    id: 'prompt-graveyard',
    updated: 'November 2026',
    contextHeading: 'Five viral freelance prompts that failed on live client work',
    contextParagraphs: [
      'Half of building a reliable prompt kit is deleting what looks clever on social media and flops in real inboxes. Every prompt below was tested on live client tasks and cut permanently:',
      '1. “Act as a world-class copywriter with 20 years of experience” (triggers theatrical fluff). 2. “Write a persuasive cold email using AIDA” (reads like spam). 3. “Make this sound more professional” (replaces plain English with stiff corporate jargon). 4. “Brainstorm 50 ideas” (produces 47 mediocre clichés). 5. “Write a full proposal from this 2-line post” (invents fake deliverables).',
    ],
    beforeExample: {
      label: 'Deleted persona prompt',
      text: '“Act as a world-class $500/hr freelance consultant. Write an irresistible AIDA pitch that closes this client immediately.”',
      whyItFails: 'Outputs exclamation-heavy marketing clichés that trigger instant buyer skepticism.',
    },
    afterExample: {
      label: 'Replacement constraint prompt',
      text: '“Use plain 8th-grade English. Ban adjectives like innovative, seamless, and world-class. State the client’s exact problem in 15 words and my deliverable in 20 words.”',
      whyItWins: 'Negative constraints (what to forbid) improve output quality far more than grand personas.',
    },
    prompts: [
      {
        label: '01. De-robotize any draft',
        whenToUse: 'Strip AI fingerprints out of emails, articles, or landing pages.',
        prompt:
          'Rewrite this text so it sounds like a sharp, plain-spoken human wrote it in one sitting. Delete: "In today’s fast-paced world", "delve", "elevate", "seamless", "leverage", "game-changer", unnecessary em-dash stacks, and hollow summary conclusions. Keep concrete facts intact.\n\nTEXT:\n[paste text]',
      },
    ],
    fieldChecklist: [
      'Use negative constraints (“ban greetings, ban adjectives, max 40 words”) instead of roleplay personas.',
      'Ask for 3 sharp options with trade-offs instead of 20 generic brainstorm bullets.',
      'If a prompt needs four paragraphs of setup, simplify the task into two smaller steps.',
    ],
  },
  'best-ai-tools-2026': {
    id: 'best-ai-tools-2026',
    updated: 'November 2026',
    contextHeading: 'A subscription-minimal stack tested on real paid deliverables',
    contextParagraphs: [
      'Solo freelancers easily bleed $180–$300/month stacking single-purpose AI wrappers that all call the exact same underlying models. After testing fourteen tools across real writing, design, and client ops work, a lean two-tool core beat bloated stacks on both speed and output quality.',
      'Anchor your workflow on one top-tier frontier chat model (Claude or ChatGPT Plus) plus clean call transcription—and only add a specialized tool when it replaces at least 4 billable hours per month.',
    ],
    beforeExample: {
      label: 'Subscription bloat ($195/mo)',
      text: 'ChatGPT + Jasper + dedicated proposal generator + AI email writer + AI social scheduler.',
      whyItFails: 'Context gets fractured across five logins and you pay 4x for weaker templates.',
    },
    afterExample: {
      label: 'Lean field stack ($20–$40/mo)',
      text: 'One primary frontier LLM with saved project prompts + automated discovery call transcription + clean invoicing.',
      whyItWins: 'Lower overhead, consistent brand voice across deliverables, and zero template lock-in.',
    },
    referenceTable: {
      heading: 'The tested core and the market — public prices, December 2026',
      caption:
        'Public list prices checked December 2026. Specialist rows that are still being documented from the test notes are omitted rather than guessed.',
      columns: ['Job', 'Tool', 'Price (Dec 2026)', 'Free plan', 'Kit verdict'],
      rows: [
        [
          'Writing & proposals (core)',
          'Claude or ChatGPT Plus',
          '$20–40/mo for the 2-tool core (the tested stack)',
          'Free tiers',
          'The core. Constrained prompts beat wrappers in every test on this site.',
        ],
        [
          'Proposal generation',
          'See the proposal generators comparison',
          '$4.99–24/mo market range',
          'Several',
          'Optional. Only after the free prompts stop being enough.',
        ],
        [
          'AI copywriting wrapper',
          'Jasper',
          'See the Jasper comparison guide',
          'Trial',
          'Lost the editing-minutes test (28–35 vs 14). Buy only for team workflows.',
        ],
      ],
      links: {
        'Claude or ChatGPT Plus': 'https://claude.com/pricing',
        Jasper: 'https://www.jasper.ai/pricing',
      },
    },
    prompts: [
      {
        label: '01. Quarterly subscription audit',
        whenToUse: 'Trim redundant software subscriptions every quarter.',
        prompt:
          'Here are the software and AI tools I pay for as a solo freelancer, with monthly costs and what I actually used them for last month: [list tools]. Flag every overlapping capability and recommend a lean stack under $50/month without hurting client delivery.',
      },
    ],
    fieldChecklist: [
      'Judge every AI tool by editing minutes required before delivery, not how impressive the demo looks.',
      'Export your best prompts into a plain Markdown or text file so you are never trapped inside one app.',
      'Audit recurring SaaS charges every 90 days and cancel anything untouched for 30 days.',
    ],
  },
  'jasper-copyai-chatgpt': {
    id: 'jasper-copyai-chatgpt',
    updated: 'November 2026',
    contextHeading: 'One real B2B SaaS brief, three drafts, timed by editing minutes',
    contextParagraphs: [
      'Rather than comparing feature checklists, we fed the identical B2B SaaS product brief into Jasper, Copy.ai, and ChatGPT (using our constrained prompt) and timed how many minutes of human editing each draft took to reach client-approval quality.',
      'Result: The constrained general-purpose prompt needed 14 minutes of editing. Both specialized marketing wrappers required 28–35 minutes because their built-in templates injected promotional filler that had to be stripped back out.',
    ],
    beforeExample: {
      label: 'Template-heavy draft',
      text: '“Supercharge your onboarding workflow today! In an ever-evolving SaaS landscape, unlocking user retention has never been more critical.”',
      whyItFails: 'Sounds like a 2022 ad template; B2B technical readers stop reading immediately.',
    },
    afterExample: {
      label: 'Voice-matched constrained draft',
      text: '“Most B2B trial users drop off between account creation and connecting their first data source. Cutting setup from five screens to one raised week-one activation by 18%.”',
      whyItWins: 'Specific, concrete, and requires minimal cleanup before sharing with a technical founder.',
    },
    referenceTable: {
      heading: 'Editing minutes to a sendable draft — same B2B SaaS brief',
      caption:
        'Timed in the editor\'s same-brief test. The two wrappers landed in the published 28–35 minute range; the exact per-tool minutes are still being pulled from the test notes.',
      columns: ['Tool', 'Editing minutes to sendable draft', 'Verdict'],
      rows: [
        ['ChatGPT + constrained prompt', '14', 'Winner for solo freelancers'],
        ['Jasper', '28–35', 'Team workflows only'],
        ['Copy.ai', '28–35', 'Team workflows only'],
      ],
      links: {
        'ChatGPT + constrained prompt': 'https://chatgpt.com/pricing',
        Jasper: 'https://www.jasper.ai/pricing',
        'Copy.ai': 'https://www.copy.ai/pricing',
      },
    },
    prompts: [
      {
        label: '01. Voice-matched drafting brief',
        whenToUse: 'Match a client’s existing editorial style before drafting articles or landing copy.',
        prompt:
          'Before writing, analyze the 2 client writing samples below for average sentence length, formality, and words they avoid. Then draft [deliverable] matching that exact cadence. Ban marketing clichés.\n\nCLIENT SAMPLES:\n[paste 2 short paragraphs]\n\nBRIEF:\n[paste outline]',
      },
    ],
    relatedGuides: [
      {
        slug: '/best-ai-tools-for-freelancers/',
        anchor: 'Best AI Tools for Freelancers',
        note: 'The wider short list for solo client work.',
      },
      {
        slug: '/ai-prompts-for-freelance-proposal-writing/',
        anchor: 'AI Prompts for Freelance Proposal Writing',
        note: 'Use the winning tool on a real proposal.',
      },
    ],
    fieldChecklist: [
      'Always feed 2 real paragraphs of the client’s best writing before asking for a first draft.',
      'Measure writing tools by total time to client-ready copy, never by generation speed.',
      'Use custom templates only if you manage multi-writer brand governance across a large team.',
    ],
  },
  'design-tools-test': {
    id: 'design-tools-test',
    updated: 'November 2026',
    contextHeading: 'A 7-day brand sprint: where AI accelerates and where craft still wins',
    contextParagraphs: [
      'Over a real seven-day identity and web sprint, AI shone during Hours 1–4: generating cohesive art-direction references, testing editorial photography lighting, and drafting realistic domain copy so wireframes never used Lorem Ipsum.',
      'Where AI still fell short: precise typographic hierarchy, optical spacing, icon stroke consistency, and scalable vector systems. Moving into real Figma grids and clean CSS early is what separates human craft from obvious AI mockups.',
    ],
    beforeExample: {
      label: 'Lorem Ipsum + generic stock',
      text: 'Presenting wireframes filled with placeholder Latin copy and mismatched free stock photography.',
      whyItFails: 'Clients get distracted by fake text and mismatched photo lighting, stalling design sign-off.',
    },
    afterExample: {
      label: 'Real copy + cohesive art direction',
      text: 'Pairing realistic, domain-specific headlines with tone-matched photography and a 2-sentence design rationale for each section.',
      whyItWins: 'Founders understand the visual logic immediately and approve layouts in one round.',
    },
    prompts: [
      {
        label: '01. Client-ready design rationale',
        whenToUse: 'Pair with Figma or staging links so non-designer clients understand your visual choices.',
        prompt:
          'Turn these rough design notes into a clear, jargon-free 4-sentence rationale for a founder. Connect each layout, color, or typography choice directly to buyer trust or conversion clarity.\n\nDESIGN NOTES:\n[paste bullet notes]',
      },
    ],
    fieldChecklist: [
      'Use AI early for realistic draft copy and cohesive photography direction—never ship default AI UI boilerplate.',
      'Pair every design presentation with a short plain-English rationale tied to the client’s business goal.',
      'Keep typography to 2 purposeful families + 1 monospace for data; resist decorative gradients and pills.',
    ],
  },
  'ai-agents-test': {
    id: 'ai-agents-test',
    updated: 'November 2026',
    contextHeading: 'Three autonomous agents tested on one real client research & outreach job',
    contextParagraphs: [
      'We gave three autonomous workflow agents the same task: research ten B2B companies, identify one real UX or content gap on each site, and prepare tailored two-line outreach drafts.',
      'The agents cut raw research gathering from 90 minutes to 18 minutes—but every single agent hallucinated at least one outdated pricing detail or sent awkwardly stiff outreach when left unsupervised. The winning pattern: automate research briefs, keep a mandatory human review gate before anything hits a client inbox.',
    ],
    beforeExample: {
      label: 'Fully autonomous cold outreach',
      text: 'Letting an agent scrape sites and auto-send emails overnight without human verification.',
      whyItFails: 'One hallucinated product detail destroys your reputation with a high-value lead permanently.',
    },
    afterExample: {
      label: 'Human-in-the-loop research brief',
      text: 'Agent gathers pricing, product positioning, and recent blog topics into a 4-bullet dossier; human verifies one real detail in 60 seconds and sends.',
      whyItWins: 'Captures 80% of the time savings with zero brand risk.',
    },
    prompts: [
      {
        label: '01. Pre-outreach 4-bullet prospect dossier',
        whenToUse: 'Turn copied homepage/about text into fast, accurate pitch preparation.',
        prompt:
          'Using ONLY the source text below (do not invent facts not present), summarize this company in 4 crisp bullets:\n1. Who buys their product.\n2. How they price or package it.\n3. Exact vocabulary they use for their customer’s main pain point.\n4. One specific content or onboarding gap worth asking about.\n\nSOURCE TEXT:\n[paste copied website text]',
      },
    ],
    fieldChecklist: [
      'Never let an autonomous agent send emails or invoices without your final click.',
      'Restrict research prompts to “ONLY use the pasted source text” to eliminate confident hallucinations.',
      'Automate repetitive internal prep (call summaries, dossier tables), keep client relationships 100% human.',
    ],
  },
};
