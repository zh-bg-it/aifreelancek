export interface GlossaryTerm {
  term: string;
  category: 'Prompting' | 'Models' | 'Workflow' | 'Risk';
  plainDefinition: string;
  freelanceExample: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Negative Constraint',
    category: 'Prompting',
    plainDefinition:
      'Telling the model explicitly what to leave out (e.g., “no greetings, no exclamation marks, ban words like elevate or seamless”).',
    freelanceExample:
      'Adding “No ‘I am a freelancer’, max 40 words” turns a generic AI cover letter into a sharp human opener.',
  },
  {
    term: 'Context Window',
    category: 'Models',
    plainDefinition:
      'The total amount of text (briefs, past drafts, feedback) a model can hold in working memory during one conversation.',
    freelanceExample:
      'Paste the client’s style guide and two published posts before drafting so the output matches their voice.',
  },
  {
    term: 'Hallucination',
    category: 'Risk',
    plainDefinition:
      'When an AI invents a plausible-sounding statistic, feature, or citation that does not actually exist.',
    freelanceExample:
      'Never let AI invent client metrics or case studies—always ground prompts in “Use ONLY the notes pasted below.”',
  },
  {
    term: 'Few-Shot Prompting',
    category: 'Prompting',
    plainDefinition:
      'Giving the model 1–3 concrete examples of the exact tone or format you want before asking it to write something new.',
    freelanceExample:
      'Pasting two of your real past emails before asking for a follow-up makes the draft sound unmistakably like you.',
  },
  {
    term: 'Human-in-the-Loop',
    category: 'Workflow',
    plainDefinition:
      'A workflow where AI handles rough prep (research summaries, transcripts, first outlines) while a human verifies and approves before delivery.',
    freelanceExample:
      'Use an agent to summarize a prospect’s site, then manually verify one detail before sending a pitch.',
  },
  {
    term: 'System Prompt / Custom Instructions',
    category: 'Prompting',
    plainDefinition:
      'Standing rules saved at the project level so you do not have to repeat your tone and formatting standards in every chat.',
    freelanceExample:
      'Save a permanent client project with their audience, forbidden buzzwords, and formatting conventions.',
  },
  {
    term: 'AI Wrapper',
    category: 'Models',
    plainDefinition:
      'A paid niche app that puts a custom interface and hidden prompt templates on top of a general model like GPT, Claude, or Gemini.',
    freelanceExample:
      'Most $39/mo proposal generators are wrappers—plain constrained prompts in a standard model usually outperform them.',
  },
  {
    term: 'Scope Creep',
    category: 'Workflow',
    plainDefinition:
      'Small unquoted client additions (“one quick extra page”) that quietly eat your project margin if not bounded in writing.',
    freelanceExample:
      'Run the Client Brief Risk Audit prompt before quoting so hidden deliverables are priced upfront.',
  },
  {
    term: 'Temperature',
    category: 'Models',
    plainDefinition:
      'A setting controlling how predictable vs. creative a model’s word choices are. Lower is factual; higher is more varied.',
    freelanceExample:
      'Keep drafts for contracts, invoices, and summaries low-creativity so facts stay exact.',
  },
  {
    term: 'Prompt Injection / Data Hygiene',
    category: 'Risk',
    plainDefinition:
      'Protecting confidential client data by stripping NDA financials, passwords, and private customer lists before pasting into public tools.',
    freelanceExample:
      'Replace real client names and private revenue numbers with “[Client A]” when testing pricing or contract prompts.',
  },
  {
    term: 'Fixed-Fee Packaging',
    category: 'Workflow',
    plainDefinition:
      'Pricing a clearly bounded set of deliverables and revision rounds for one flat fee instead of billing by the hour.',
    freelanceExample:
      'Using AI to cut research time increases your effective hourly rate under fixed pricing instead of penalizing your speed.',
  },
  {
    term: 'Voice Calibration',
    category: 'Prompting',
    plainDefinition:
      'Editing out predictable AI rhythm—triads of adjectives, em-dash piles, and cheerleader intros—so copy reads like a specific person.',
    freelanceExample:
      'Read the final 3-sentence email out loud; if you wouldn’t say it on a call, delete it.',
  },
];

export function filterGlossaryTerms(terms: GlossaryTerm[], query: string): GlossaryTerm[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return terms;
  return terms.filter(
    (item) =>
      item.term.toLowerCase().includes(clean) ||
      item.category.toLowerCase().includes(clean) ||
      item.plainDefinition.toLowerCase().includes(clean) ||
      item.freelanceExample.toLowerCase().includes(clean)
  );
}

// Email capture: the owner pastes the Kit form (or landing page) URL for the
// free Proposal Prompt Pack here. While this is an empty string, the
// EmailCapture component renders a "signup opening shortly" state and never
// fakes a signup.
export const EMAIL_FORM_ACTION_URL = 'https://ai-freelance-kit.kit.com/851403ef89';
