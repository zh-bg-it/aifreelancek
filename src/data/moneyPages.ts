import type { GuideArticleDetail } from './guideArticles';

export const MONEY_PAGE_ARTICLES: Record<string, GuideArticleDetail> = {
  'unpaid-invoices': {
    id: 'unpaid-invoices',
    updated: 'November 2026',
    contextHeading: 'Why overdue invoices stall and how the 21-day ladder clears them',
    contextParagraphs: [
      'Your invoice passed its due date and the client has gone quiet. Below are four short, copy-paste escalation emails for Day 1, Day 7, Day 14, and Day 21, plus a structured prompt to adapt tone without burning a good account or giving up payment control.',
      'During the first seven days after a Net 15 or Net 30 due date, non-payment is usually operational friction: a buried PDF, a missing purchase order number, or a founder who forgot to forward the bill to bookkeeping. Anger on Day 2 damages good relationships, while silence through Day 30 trains accounting to pay you last.',
    ],
    sections: [
      {
        heading: 'The 21-day escalation rules',
        paragraphs: [
          'Good collections follow a calendar, not a mood. Every message stays inside the original invoice thread, cites the exact invoice number and amount in line one, and includes both the attached PDF and a direct payment link.',
          'Never ask "did you see this?" Ask for a scheduled payout date. Bookkeepers work off fixed payment runs (often every Friday or the 1st and 15th), so asking for the scheduled date surfaces missing W-9s or approval bottlenecks in a single reply.',
        ],
        bullets: [
          {
            lead: 'Day 1 overdue:',
            text: 'Assume an inbox miss. Keep it under 45 words, zero blame, one payment link.',
          },
          {
            lead: 'Day 7 overdue:',
            text: 'Shift from reminder to confirmation. Ask explicitly which date accounts payable has it queued.',
          },
          {
            lead: 'Day 14 overdue:',
            text: 'Pause active work calmly. Never deliver new milestones while a previous invoice sits two weeks late.',
          },
          {
            lead: 'Day 21 overdue:',
            text: 'Switch to formal written notice referencing your late-fee clause or small-claims cutoff date.',
          },
        ],
      },
      {
        heading: 'When to stop writing emails and pick up the phone',
        paragraphs: [
          'Email stops working once a client feels embarrassed about cash flow. If Day 14 passes with zero reply while the contact is active on Slack, send a two-sentence note offering a five-minute call or a split payment plan (50% this Friday, 50% in 14 days).',
          'A partial payment plan beats an unpaid full invoice. Once a client sends the first half, the psychological wall breaks and the balance almost always clears on schedule.',
        ],
      },
    ],
    referenceTable: {
      heading: 'The 4-email overdue escalation schedule',
      caption: 'Save all four drafts before you ever need them so late bills never steal emotional energy.',
      columns: ['Timing', 'Primary goal', 'Max length', 'Action taken'],
      rows: [
        ['Day 1 late', 'Resurface buried invoice', '45 words', 'Re-attach PDF + direct pay link'],
        ['Day 7 late', 'Lock a payout date', '60 words', 'CC accounting / ask scheduled run date'],
        ['Day 14 late', 'Protect unpaid labor', '70 words', 'Pause active deliverables until cleared'],
        ['Day 21 late', 'Formal payment cutoff', '80 words', 'State 5-business-day final deadline'],
      ],
    },
    beforeExample: {
      label: 'Apologetic reminder (gets buried)',
      text: '“Hey! Sorry to bug you, I know things are crazy over there, just wanted to gently bump invoice #1042 from last month whenever you get a spare minute. No rush!”',
      whyItFails:
        'Writing "sorry to bug you" and "no rush" signals that your bill is optional, so busy founders leave it for next week.',
    },
    afterExample: {
      label: 'Day-7 date-request email (gets scheduled)',
      text: '“Hi Jordan, Invoice #1042 ($1,200, due May 1) is 7 days past due. The PDF is attached and the direct payment link is below. Could you confirm which date accounts payable has this scheduled?”',
      whyItWins:
        'Polite, impossible to misread, gives the link right away, and asks a concrete operational question.',
    },
    promptsHeading: 'Copy-paste email scripts & customization prompt',
    promptsSubheading:
      'These four templates work verbatim. Use the prompt underneath only when you need to adapt tone for a tricky agency or split payment.',
    copyLabel: 'Copy script',
    prompts: [
      {
        label: '01. Ready-to-send 4-email ladder (verbatim templates)',
        whenToUse: 'Replace the bracketed details and send inside the original invoice thread.',
        prompt:
          '--- DAY 1 OVERDUE ---\nSubject: Re: Invoice #[number] ($[amount])\nHi [Name], quick nudge that Invoice #[number] ($[amount]) was due yesterday ([date]). PDF attached and direct link here: [link]. Let me know if you need anything else to process it.\n\n--- DAY 7 OVERDUE ---\nSubject: Re: Invoice #[number] - scheduled payment date?\nHi [Name], Invoice #[number] ($[amount], due [date]) is now 7 days past due. Direct link: [link]. Could you confirm which date accounts payable has this scheduled? Happy to CC your bookkeeper if easier.\n\n--- DAY 14 OVERDUE (WORK PAUSE) ---\nSubject: Pausing [project] until Invoice #[number] clears\nHi [Name], Invoice #[number] ($[amount], due [date]) is 14 days overdue. Per our agreement, I am pausing new work on [next deliverable] until this balance clears ([link]). As soon as it lands, I will jump right back in.\n\n--- DAY 21 OVERDUE (FINAL NOTICE) ---\nSubject: Final notice - Invoice #[number] ($[amount])\nHi [Name], Invoice #[number] ($[amount]) is 21 days past due with no scheduled payment date. Please settle the balance via [link] by [date + 5 business days] to avoid [late fee / collections / transfer hold on final files]. If cash flow is tight, reply today to set up a 50/50 split.',
      },
      {
        label: '02. Custom escalation prompt (for sensitive or retainer clients)',
        whenToUse: 'Use when a normally reliable client goes late and you want to stay firm without losing the retainer.',
        prompt:
          'Role: Calm solo freelancer handling accounts receivable directly.\nInput: Client relationship ([e.g., 8-month retainer, usually pays on time]), Invoice #[number], Amount ($[amount]), Days overdue ([number]), Active deliverable ([name]).\nOutput: One email under 65 words with a clear subject line and direct ask for a payment date.\nConstraints: Zero apologies ("sorry to bother"), zero passive-aggression, no exclamation marks, include placeholders for [payment link] and [due date].\nSample output line: "Invoice #1088 ($1,500, due Oct 1) is 10 days past due. Could you share the date your team has it queued?"',
      },
    ],
    faqs: [
      {
        question: 'Should I charge a late fee on the very first overdue invoice?',
        answer:
          'Usually no. Keep a 1.5% monthly late-fee clause in your scope agreement as backup, then waive it once as a goodwill gesture when a good client pays after Day 7. Enforcing an $18 fee on a $1,200 retainer client rarely beats keeping the account smooth.',
      },
      {
        question: 'Can I pause work on Day 14 if the client is halfway through a launch?',
        answer:
          'Yes, provided your agreement ties ongoing deliverables to current invoices. State the pause calmly as standard policy, not punishment. Active launches give you the clearest incentive to settle quickly, because unblocking delivery becomes the client’s fastest reason to clear the bill.',
      },
      {
        question: 'What if the client still ignores Day 21?',
        answer:
          'Stop writing long emails. Send a dated PDF demand letter with a 7-day deadline, withhold final source files or copyright transfer if your contract ties IP to full payment, and check whether small claims filing makes sense for the unpaid balance.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-contract-scope/',
        anchor: 'Contract Scope: 12 Clauses',
        note: 'Add the work-pause and IP-on-payment clauses before starting the next job.',
      },
      {
        slug: '/ai-prompts-for-freelance-pricing/',
        anchor: 'Pricing: Quote Without Fear',
        note: 'Collect a 50% kickoff deposit so you never carry 100% of late-payment risk.',
      },
      {
        slug: '/ai-prompts-for-client-follow-up/',
        anchor: 'Client Follow-Up That Gets Replies',
        note: 'Short 3-sentence nudges for prospects who go quiet before signing.',
      },
    ],
    fieldChecklist: [
      'Attach the PDF invoice AND paste the direct payment link in every single follow-up.',
      'Ask for a specific payout date ("when is this scheduled?") instead of a vague reminder.',
      'Require a 50% deposit upfront on every new client so unpaid risk stays cut in half.',
      'Tie final source files and copyright transfer to cleared final payment in your scope agreement.',
    ],
  },

  'proposal-prompts': {
    id: 'proposal-prompts',
    updated: 'November 2026',
    contextHeading: 'Why hiring founders archive 9 out of 10 proposals in four seconds',
    contextParagraphs: [
      'You found a strong client brief and have fifteen minutes to pitch before thirty generic applicants bury the inbox. This guide breaks down a 140-word plain-text proposal structure, plus structured prompts, that mirrors the client’s exact problem in line one and gets read on a phone screen.',
      'In the live SaaS blog test tracked on our homepage, a 90-word generic opener ("Hi! I am a SaaS writer with 5+ years of experience...") got zero reply. Switching to a 40-word two-line opening that named the founder’s product and included two tailored titles earned a reply in three hours.',
    ],
    sections: [
      {
        heading: 'The four-part 140-word proposal anatomy',
        paragraphs: [
          'Buyers reviewing applicants do not want an agency deck for a $900 to $4,000 engagement. They want fast proof that you understood the brief, have shipped similar work, and will be easy to manage.',
          'Keep your first message strictly inside four compact blocks. Save detailed legal terms and onboarding checklists for after the prospect replies.',
        ],
        bullets: [
          {
            lead: 'Lines 1–2 (Problem mirror, max 40 words):',
            text: 'Name their product and exact bottleneck using words copied straight from their brief.',
          },
          {
            lead: 'Line 3 (One-sentence proof, max 35 words):',
            text: 'One relevant past project, deliverable shipped, and concrete outcome. Skip your life story.',
          },
          {
            lead: 'Lines 4–5 (Plain-English scope):',
            text: 'Exact deliverables, turnaround window, and what you need from them to begin.',
          },
          {
            lead: 'Final line (Low-friction next step):',
            text: 'Give two concrete times for a 15-minute call or invite a one-word "go" reply.',
          },
        ],
      },
      {
        heading: 'Where AI helps and where it ruins your pitch',
        paragraphs: [
          'AI fails when you ask it to "write a persuasive freelance proposal." Models default to cheerleader phrasing ("thrilled to apply", "uniquely positioned") that buyers instantly spot as mass outreach.',
          'Use AI with hard negative constraints instead: feed it the raw job post, forbid greetings and adjectives, enforce a 40-word cap, and then manually swap in one observation from clicking around the client’s actual website.',
        ],
      },
    ],
    referenceTable: {
      heading: 'Word budget for a cold or inbound freelance proposal',
      caption: 'If the entire pitch cannot be read without scrolling twice on a phone, cut it down.',
      columns: ['Section', 'Target length', 'What must be inside', 'What to delete'],
      rows: [
        ['Opening hook', '25–40 words', 'Client product + exact brief problem', 'Greetings, "I am a freelancer"'],
        ['Proof line', '25–35 words', '1 relevant past project + outcome', 'Resume history, 5 unrelated links'],
        ['Mini-scope', '30–45 words', 'Deliverables + delivery window', 'Methodology jargon, mission copy'],
        ['Next step', '15–20 words', 'Two time slots or quick yes/no ask', '"Looking forward to hearing from you!"'],
      ],
    },
    beforeExample: {
      label: 'Control test opener (ignored)',
      text: '“Hello! I saw your job post for a SaaS blog writer and would love to apply. I have five years of content marketing experience and specialize in engaging, SEO-friendly articles that drive results.”',
      whyItFails:
        '90 words, zero mention of the client’s product, and zero scope. It could have been mass-pasted to fifty job posts.',
    },
    afterExample: {
      label: 'Two-line opening (replied in 3 hours)',
      text: '“Your onboarding blog needs four technical posts a month that stop trial users stalling before setup. I can research, draft, and deliver all four in 12 days, starting with two sample titles below.”',
      whyItWins:
        '35 words. Mirrors the client’s exact bottleneck in sentence one and offers concrete momentum in sentence two.',
    },
    promptsHeading: 'Copy-paste proposal prompts (structured format)',
    promptsSubheading:
      'Every prompt below sets Role, Input, Output, Constraints, and a sample line so the model cannot drift into corporate fluff.',
    copyLabel: 'Copy prompt',
    prompts: [
      {
        label: '01. Two-line proposal opening (40-word cap)',
        whenToUse: 'Use for cold emails, inbound inquiries, Upwork listings, or LinkedIn replies.',
        prompt:
          'Role: Plain-spoken solo freelancer pitching a busy founder.\nInput: Job post pasted below.\nOutput: Exactly two opening sentences (maximum 40 words total). Sentence 1 names the client’s product and exact problem using their own words. Sentence 2 states the concrete deliverable and timeline I can handle.\nConstraints: No greeting ("Hi/Hello"), no "I am a", no compliments, no exclamation marks, ban adjectives like innovative, seamless, or passionate.\nSample output line: "Your B2B onboarding docs lose trial users at step two. I can rewrite the four core setup guides in 10 days."\n\nJOB POST:\n[paste job post here]',
      },
      {
        label: '02. One-sentence proof distiller',
        whenToUse: 'Turn messy notes from a past project into one sharp proof sentence.',
        prompt:
          'Role: Direct editorial copywriter.\nInput: Rough notes from one past project I completed.\nOutput: One single proof sentence (maximum 35 words) stating what the past client needed, what I shipped, and the result, using only facts present in my notes.\nConstraints: Do not invent metrics or client names. No bragging adjectives.\nSample output line: "Last quarter I rebuilt onboarding emails for an accounting SaaS, shipping six sequences in eight days before their v2 launch."\n\nPAST PROJECT NOTES:\n[paste honest notes here]',
      },
      {
        label: '03. Low-friction scope & closer',
        whenToUse: 'Close the proposal cleanly so replying takes five seconds.',
        prompt:
          'Role: Peer-level solo freelancer.\nInput: My deliverables ([list]), turnaround ([days]), and two open call windows ([times]).\nOutput: Two short closing sentences (under 45 words total). Sentence 1 summarizes deliverables and timing. Sentence 2 offers either a 15-minute call at those two times or replying "go" for a fixed quote.\nConstraints: No "please let me know your thoughts", no exclamation marks.\nSample output line: "I can deliver all four drafts in Google Docs within 12 days. Free Tuesday 2pm or Wednesday 10am for a 15-minute scope check?"',
      },
    ],
    faqs: [
      {
        question: 'Should I put my price inside the very first proposal email?',
        answer:
          'Only when the job post states a crystal-clear deliverable (like "4 blog posts" or "1 landing page"). When the brief is vague, pitch a tight opening plus two clarifying questions first, then send a fixed-fee package quote after a quick discovery call.',
      },
      {
        question: 'How many portfolio links should I attach to a proposal?',
        answer:
          'Two maximum, and both must match the exact format the client is hiring for. Sending a general portfolio homepage forces a busy founder to hunt through unrelated projects, which usually ends with them closing the tab.',
      },
      {
        question: 'What if the job post explicitly asks for a custom sample idea?',
        answer:
          'Always include it right below your two-line opening. Most applicants skip small test prompts, so giving two thoughtful article titles or one specific UX fix immediately moves your pitch into the top 5% of replies.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-discovery-call/',
        anchor: 'Discovery Call: The 18-Minute Script',
        note: 'What to ask once they reply so budget and stakeholders are clear before quoting.',
      },
      {
        slug: '/ai-prompts-for-freelance-pricing/',
        anchor: 'Pricing: Quote Without Fear',
        note: 'Turn the approved scope into a clean fixed-fee package without hourly haggling.',
      },
      {
        slug: '/ai-prompts-for-client-follow-up/',
        anchor: 'Client Follow-Up That Gets Replies',
        note: 'Follow up calmly on Day 5 if a warm pitch goes quiet.',
      },
    ],
    fieldChecklist: [
      'Keep the initial pitch under 140 words. Check it on your phone before hitting send.',
      'Delete any sentence that could be pasted into a different client’s pitch without changing a noun.',
      'Include one real detail you noticed on their actual website or product.',
      'Never include more than two tightly matched portfolio samples.',
    ],
  },

  'pricing-quote': {
    id: 'pricing-quote',
    updated: 'November 2026',
    contextHeading: 'When hours appear on a quote, clients debate your hours',
    contextParagraphs: [
      'A prospect asks for a price and you are staring at an hourly spreadsheet wondering how to quote without getting nickel-and-dimed. This guide shows how to calculate a safe fixed fee privately, write a 115-word package quote that removes hourly haggling, and anchor a 50% deposit upfront.',
      'On the SaaS blog job documented on our homepage, Quote A listed "$30/hr × 16–20 hours ($480–$600)" and triggered a full day of back-and-forth over research time. Quote B removed every mention of hours, quoted the same four posts as a $900 fixed package, and got approved in four hours.',
    ],
    sections: [
      {
        heading: 'How to price a fixed package privately before writing the email',
        paragraphs: [
          'Fixed-fee pricing does not mean guessing a round number out of thin air. Calculate your real internal cost first: realistic production hours (including calls, revisions, and admin) multiplied by your target hourly floor, plus a 15–25% uncertainty buffer for new clients or vague briefs.',
          'Round the result cleanly to the nearest $25 or $50. A quote of "$1,450 fixed" reads like a real business package; "$1,417.50" looks like you multiplied hours behind the curtain and invites the client to ask for the breakdown.',
        ],
        bullets: [
          {
            lead: 'Step 1 (Internal math only):',
            text: 'Estimate total hours honestly, including discovery, two edit rounds, and Slack or email time.',
          },
          {
            lead: 'Step 2 (Risk buffer):',
            text: 'Add 15% for clean briefs with one decision-maker, or 25% when multiple stakeholders must sign off.',
          },
          {
            lead: 'Step 3 (Lock the fence):',
            text: 'Put exact deliverable count, revision cap (2 consolidated rounds), and delivery window right next to the price.',
          },
          {
            lead: 'Step 4 (Payment cadence):',
            text: 'Default to 50% deposit to lock the calendar slot, 50% on final delivery (or 100% upfront under $600).',
          },
        ],
      },
      {
        heading: 'Why two options close faster than one take-it-or-leave-it quote',
        paragraphs: [
          'When you send a single price, the client’s brain defaults to "Yes or No." When you send Option A (Core scope) and Option B (Core plus one high-impact add-on), the decision shifts to "Which package fits our quarter?"',
          'Keep both options structurally identical in payment terms and revision limits. Vary only deliverables and depth so the price gap feels obvious and fair.',
        ],
      },
    ],
    referenceTable: {
      heading: 'Hourly estimate vs. fixed-fee package on the same job',
      caption: 'Operational differences observed when moving off hourly line items.',
      columns: ['Dimension', 'Hourly quote ($480–$600)', 'Fixed package ($900)', 'Operational impact'],
      rows: [
        ['Client focus', 'Minutes per draft & research speed', 'Deliverables & launch date', 'Eliminates micromanagement'],
        ['AI speed gain', 'Penalizes you (fewer billable hours)', 'Increases your effective hourly rate', 'Rewards better workflows'],
        ['Budget surprise', 'Open-ended risk on client', 'Zero surprise for client', 'Faster founder approval'],
        ['Extra requests', 'Blurred into vague extra hours', 'Clean paid add-on (+$225/post)', 'Protects project margin'],
      ],
    },
    beforeExample: {
      label: 'Hourly estimate (invited a 1-day debate)',
      text: '“I estimate roughly 16–20 hours at $30/hr, so around $480–$600 depending on how long research and client edits take.”',
      whyItFails:
        'Pushes unpredictable cost risk onto the buyer and turns every research hour into a line-item debate.',
    },
    afterExample: {
      label: 'Fixed package (approved in 4 hours)',
      text: '“The package is $900: four researched posts (1,500 words each), two consolidated revision rounds, delivered in Google Docs within 12 days. Fifty percent ($450) to start, fifty percent on delivery.”',
      whyItWins:
        'Total cost, deliverables, edit limits, timeline, and payment schedule sit clearly in two calm sentences.',
    },
    promptsHeading: 'Copy-paste fixed-quote prompts',
    promptsSubheading:
      'Calculate your private floor in our Rate Sanity Check on the homepage first, then drop the final number into either prompt below.',
    copyLabel: 'Copy prompt',
    prompts: [
      {
        label: '01. Hourly-to-fixed package converter',
        whenToUse: 'Turn rough scope notes and a target package number into a clean 115-word quote email.',
        prompt:
          'Role: Experienced solo freelancer sending a fixed-fee project quote.\nInput: Deliverables ([list]), Target fixed fee ($[amount]), Turnaround ([days/weeks]), Start condition (50% deposit).\nOutput: A plain-text email under 115 words stating exact deliverables, 2 consolidated revision rounds included, delivery window, total price, and 50/50 payment schedule.\nConstraints: Strictly forbid any mention of hours, hourly rates, or "estimate". No filler enthusiasm or exclamation marks.\nSample output line: "Package fee is $1,400 fixed: homepage + pricing copy, two consolidated edit rounds, delivered within 10 business days of kickoff."\n\nSCOPE NOTES:\n[paste scope and package fee]',
      },
      {
        label: '02. Two-option quote builder (Core vs. Full)',
        whenToUse: 'Use when a client has not shared an exact budget ceiling and you want to anchor value cleanly.',
        prompt:
          'Role: Calm solo consultant presenting two clear project tiers.\nInput: Option A deliverables & price ($[core]), Option B deliverables & price ($[full]), Turnaround ([days]).\nOutput: One scannable email under 165 words comparing Option A and Option B with 3 short bullets each, identical 2-round revision caps, and identical 50/50 payment terms.\nConstraints: No sales hype, no "recommended" pressure language, end with one plain question asking which tier fits their timeline.\nSample output line: "Option A covers the core rewrite ($1,200); Option B adds the onboarding sequence and QA pass ($1,850)."',
      },
    ],
    faqs: [
      {
        question: 'What if a client insists on knowing my hourly rate?',
        answer:
          'Keep it simple: "I quote fixed packages so you never get surprised by a bigger bill if research runs long. For this scope the flat fee is $X." If enterprise procurement strictly requires an hourly cap, divide your full buffered package price by expected hours.',
      },
      {
        question: 'When should I ask for 100% upfront instead of 50/50?',
        answer:
          'Ask for 100% upfront on any starter project, audit, or single deliverable under $600 to $800. Splitting a $400 job into two $200 invoices doubles invoicing overhead and payment friction for both you and the client.',
      },
      {
        question: 'How do I handle a client who says my fixed quote is too high?',
        answer:
          'Hold your price for the full scope and offer a lighter package at their budget by removing one concrete deliverable. Never cut the fee while keeping the exact same workload, because that signals your first quote was inflated.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-freelance-negotiation/',
        anchor: 'Negotiation Scripts: 5 Attacks, 5 Counters',
        note: 'Exact scope-trade replies when a prospect pushes back on price.',
      },
      {
        slug: '/ai-prompts-for-contract-scope/',
        anchor: 'Contract Scope: 12 Clauses',
        note: 'Protect your fixed fee with clear revision limits and change-order terms.',
      },
      {
        slug: '/ai-prompts-for-raising-rates/',
        anchor: 'Raising Rates with Existing Clients',
        note: '30-day calm notice templates when legacy clients sit below your current floor.',
      },
      {
        slug: '/ai-prompts-for-unpaid-invoices/',
        anchor: 'Unpaid Invoices: The 4-Email Ladder',
        note: 'A 50% deposit halves the risk; this ladder collects the rest.',
      },
    ],
    fieldChecklist: [
      'Never display hourly math inside a fixed-fee quote. Keep hour estimates strictly private.',
      'Include a 15–25% buffer for communication, edits, and unexpected stakeholder delays.',
      'State exact revision count ("two consolidated rounds") right next to the price.',
      'Tie your delivery timeline explicitly to kickoff deposit receipt ("12 days from deposit").',
    ],
  },

  'contract-scope': {
    id: 'contract-scope',
    updated: 'November 2026',
    contextHeading: 'Plain-English clauses that stop scope creep without stalling signatures',
    contextParagraphs: [
      'A client just asked for "one quick extra page" mid-project, or you are about to start a $2,000 engagement with nothing in writing beyond a Slack thread. Below are the operational scope clauses that prevent unpaid extra hours, plus word-for-word change-order scripts you can send in two minutes.',
      'Fourteen-page corporate contracts slow down $1,000 to $5,000 freelance projects because founders forward them to legal and forget about them for three weeks. Clear one-page operational terms written in plain English get signed the same afternoon and solve 95% of real freelance disputes.',
    ],
    sections: [
      {
        heading: 'The four scope traps that quietly erase freelance margin',
        paragraphs: [
          'Scope creep rarely arrives as a giant demands list. It arrives as tiny, reasonable-sounding favors: an extra stakeholder joining on Round 3, feedback trickling in over six separate Slack messages, or a project going silent for a month and suddenly returning as "urgent."',
          'Put clear rules on those four exact failure points before work begins. Good clients appreciate operational clarity; only bad clients object to written boundaries.',
        ],
        bullets: [
          {
            lead: 'Consolidated revisions:',
            text: 'Specify "2 consolidated revision rounds" so three teammates send one combined list, not three separate rewrites.',
          },
          {
            lead: 'Client dormancy / pause clause:',
            text: 'If client feedback stalls for 14+ calendar days, work completed to date is invoiced and restart scheduling moves to your next open slot.',
          },
          {
            lead: 'Change-order trigger:',
            text: 'Any deliverable not listed in the original bullet list gets a quick written add-on quote before work starts, even small ones.',
          },
          {
            lead: 'IP tied to final payment:',
            text: 'Full ownership and source-file rights transfer automatically the moment the final invoice clears, not upon draft delivery.',
          },
        ],
      },
      {
        heading: 'How to enforce a change order without sounding rigid',
        paragraphs: [
          'Enforce scope on the very first out-of-scope request. If you absorb two "quick favors" silently and charge for the third, the client feels blindsided because you trained them to expect free additions.',
          'Keep your reply warm and fast: say yes first, state the exact add-on fee and schedule impact, and ask for a one-word "approved" reply. On our live SaaS blog job, adding a fifth product-launch post at +$225 took four calm sentences and zero friction.',
        ],
      },
    ],
    referenceTable: {
      heading: 'Common freelance scope traps vs. protective clauses',
      caption: 'Plain operational wording protects both sides and avoids multi-week contract delays.',
      columns: ['Common trap', 'Weak wording', 'Protective plain-English clause'],
      rows: [
        ['Endless edits', '"Revisions until satisfied"', '"Includes 2 consolidated edit rounds within 5 business days per draft."'],
        ['Ghosting mid-job', 'No mention of delays', '"If feedback pauses >14 days, completed work bills and timeline resets."'],
        ['"One quick extra"', 'Verbal favor on Slack', '"Items outside listed deliverables require written add-on approval first."'],
        ['Unpaid final bill', 'Silent on IP ownership', '"Final copyright and source files transfer upon receipt of final payment."'],
      ],
    },
    beforeExample: {
      label: 'Absorbing scope creep silently',
      text: '“Sure, no problem! I can throw in the extra landing page section and rewrite the emails too, I’ll squeeze it in over the weekend.”',
      whyItFails:
        'Cuts your effective rate in half, breeds resentment, and teaches the client that quoted scope is flexible.',
    },
    afterExample: {
      label: 'Four-sentence calm change order',
      text: '“Happy to add the product-launch post alongside the four core articles. Because it sits outside the original four-post package, I can add it as a $225 add-on and still hit our Day 12 delivery date. Reply ‘approved’ and I’ll slot it in today.”',
      whyItWins:
        'Says yes warmly, states cost and timeline transparently, and creates written approval in one click.',
    },
    promptsHeading: 'Copy-paste scope clauses & change-order script',
    promptsSubheading:
      'Use these plain-English operational templates directly in proposals, SOWs, and mid-project emails.',
    copyLabel: 'Copy script',
    prompts: [
      {
        label: '01. Core operational scope block (verbatim template)',
        whenToUse: 'Paste at the bottom of your accepted quote or one-page SOW before collecting the deposit.',
        prompt:
          'PROJECT SCOPE & OPERATING TERMS\n- Deliverables: [exact bullet list + quantities/word counts]\n- Timeline: Begins upon receipt of the 50% kickoff deposit; target delivery [date / X business days].\n- Revisions: Includes two (2) consolidated revision rounds per deliverable, submitted within 5 business days of each draft. New direction or out-of-scope additions are quoted separately before work starts.\n- Pause & Dormancy: If client assets or feedback stall for more than 14 calendar days, work completed to date is invoiced and remaining milestones reschedule to the next available opening.\n- Payment & Ownership: 50% deposit to start, 50% upon final delivery (Net 7). Final copyright and editable source files transfer automatically once full payment clears.\n- Cancellation (Kill Fee): If the client cancels mid-project, the kickoff deposit is non-refundable and covers reserved calendar time and completed work.',
      },
      {
        label: '02. Mid-project change-order email prompt',
        whenToUse: 'Send the same day a client asks for any deliverable outside your agreed scope list.',
        prompt:
          'Role: Helpful, boundary-clear solo freelancer replying to an active client.\nInput: Original package ([e.g., 4 blog posts]), Extra request ([e.g., 1 launch email sequence]), Add-on fee ($[amount]), Timeline impact ([same date or +X days]).\nOutput: A friendly 4-sentence email saying yes to the request, stating the add-on fee and timeline impact plainly, and asking for a quick "approved" reply before starting.\nConstraints: Zero lecturing, zero "per my contract" hostility, under 75 words.\nSample output line: "Happy to add the launch sequence. It is a $300 add-on and moves final delivery by two days; reply ‘approved’ if you want me to start."',
      },
    ],
    faqs: [
      {
        question: 'Is an email "approved" reply actually useful for small change orders?',
        answer:
          'Yes. For add-ons under $1,000, requiring a fresh DocuSign slows momentum unnecessarily. A short email stating deliverable, price, and timeline, followed by the client replying "approved," gives both sides a clear written record in ten seconds.',
      },
      {
        question: 'What counts as one "consolidated" revision round?',
        answer:
          'All stakeholders review the draft internally and return one unified list of comments by a single deadline. Piecemeal edits trickling in across four days from different team members are explicitly grouped or billed as an additional round.',
      },
      {
        question: 'What if a client refuses a kill-fee or deposit clause?',
        answer:
          'Treat pushback on basic 50/50 protection as a diagnostic signal. For established companies with rigid Net 30 accounts payable, you can split into three milestone bills (40/30/30), but never deliver 100% of a first project on pure trust.',
      },
    ],
    relatedGuides: [
      {
        slug: '/ai-prompts-for-unpaid-invoices/',
        anchor: 'Unpaid Invoices: The 4-Email Ladder',
        note: 'What to send if an approved milestone invoice passes its due date.',
      },
      {
        slug: '/ai-prompts-for-freelance-pricing/',
        anchor: 'Pricing: Quote Without Fear',
        note: 'Package deliverables cleanly before writing the scope agreement.',
      },
      {
        slug: '/first-30-days-client-onboarding/',
        anchor: 'The First 30 Days: Onboarding Sequence',
        note: 'Use Friday updates to keep revisions predictable from week one.',
      },
    ],
    fieldChecklist: [
      'List what is explicitly EXCLUDED (stock licensing, CMS uploading, extra pages) whenever ambiguity exists.',
      'Define consolidated feedback so multiple reviewers send one combined list.',
      'Send a calm change order on the very first out-of-scope ask, never wait until request #3.',
      'Save every written "approved" change-order email inside the client’s shared project folder.',
    ],
  },
};
