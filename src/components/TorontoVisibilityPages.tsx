const CTA =
  'mailto:hello@aifreelancekit.com?subject=Toronto%20Persian%20AI%20Visibility%20Sprint&body=Hello%20Zhiwar%2C%0A%0AI%20run%20a%20Toronto%2FGTA%20immigration%20practice%20and%20want%20a%20founding%20spot%20in%20the%20Persian%E2%80%93English%20AI%20Visibility%20Sprint.%0A%0AWebsite%3A%0AGoogle%20Business%20Profile%3A%0AMain%20services%3A%0A';

function CtaButton({ label = 'Claim a founding spot' }: { label?: string }) {
  return (
    <a href={CTA} className="inline-flex items-center justify-center rounded-full bg-[#143625] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#2E6645]">
      {label}
    </a>
  );
}

const deliverables = [
  ['20 buyer prompts tested', 'Fixed Persian and English questions real clients ask Google and AI assistants, run with dates and screenshots.'],
  ['Before/after evidence sheet', 'Exactly where your practice appears, where a competitor is recommended instead, and what changed after the fixes.'],
  ['Google Business Profile check', 'Categories, services, languages, hours, photos, reviews and profile defects that weaken local visibility.'],
  ['Five shipped page fixes', 'Titles, headings, service copy, schema/FAQ structure and language signals fixed on five priority pages.'],
  ['Internal-link map', 'A clear path from Persian and English service pages to consultation pages, so search engines understand what you sell.'],
  ['30-minute handover', 'What changed, what to watch, and the next fixes worth doing. No vague audit homework.'],
];

const faqs = [
  ['Do you guarantee rankings or AI recommendations?', 'No. Nobody controls Google or AI answers. I guarantee the listed fixes are shipped within seven days after access and deposit, or you do not pay the balance.'],
  ['What do you need from me?', 'Website access, Google Business Profile access, your main services, and approval of Persian wording. The seven-day clock starts when access and the 50% deposit are in place.'],
  ['Is a full Persian website included?', 'No. The sprint fixes five priority pages and the visibility signals around them. A full Persian landing-page rewrite or a larger translation project is quoted separately.'],
  ['Who is this for?', 'Toronto/GTA immigration lawyers and RCIC consultants who serve, or want to serve, Persian-speaking clients and are hard to find in Persian search or AI answers.'],
  ['Why only five founding spots?', 'I deliver this personally in the evenings and measure every sprint. Five spots keep delivery inside the promised scope and timeline.'],
];

export function TorontoVisibilityLanding() {
  return (
    <article className="bg-[#F8F7F4] text-[#151D18]">
      <section className="mx-auto max-w-[980px] px-6 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6645]">Toronto / GTA · Immigration lawyers &amp; RCICs</p>
        <h1 className="font-editorial mt-5 max-w-[880px] text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl" style={{ textWrap: 'balance' }}>
          Persian-speaking clients are asking Google and AI who to hire. Make sure your practice is in the answer.
        </h1>
        <p className="mt-6 max-w-[760px] text-lg leading-relaxed text-[#4E5B53] sm:text-xl">
          A seven-day Persian–English AI Visibility Sprint for Toronto immigration practices: tested buyer prompts, dated evidence, and five visibility fixes shipped for you.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <CtaButton />
          <p className="text-sm font-medium text-[#4E5B53]"><strong className="text-[#151D18]">$199 founding</strong> · maximum 5 spots · then $349</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {['20 Persian + English prompts', '5 fixes shipped, not just listed', '7 days after access'].map((item) => (
            <div key={item} className="rounded-2xl border border-[#E3E0D7] bg-white px-5 py-4 font-semibold">{item}</div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-[980px] gap-10 px-6 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-editorial text-3xl font-medium sm:text-4xl">The problem is usually invisible to the owner.</h2>
            <p className="mt-5 leading-relaxed text-[#4E5B53]">Your site may say “Farsi spoken” in one English sentence, have no Persian service page, carry stale regulator wording, duplicate domains, or a Google profile that never tells search engines which immigration services you actually offer. A Persian-speaking client asks in Persian, an AI answer names somebody else, and you never see the lost consultation.</p>
          </div>
          <ul className="space-y-3 text-[#36423B]">
            {['Farsi claimed, but no Persian-script page to find', 'English-only homepage for Persian search intent', 'Wrong or stale professional details', 'Google profile services and languages left incomplete', 'No dated evidence of how AI answers describe you'].map((item) => (
              <li key={item} className="rounded-xl bg-[#F8F7F4] px-5 py-4">✕&nbsp; {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[980px] px-6 py-16 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6645]">Proof, with query and date</p>
        <h2 className="font-editorial mt-3 text-3xl font-medium sm:text-4xl">Native Persian search work, not generic GEO.</h2>
        <p className="mt-5 max-w-[820px] leading-relaxed text-[#4E5B53]">
          I am <a className="font-semibold text-[#143625] underline underline-offset-4" href="/author/zhiwar-darogar/">Zhiwar Darogar</a>, lead web developer, SEO and AI automation &amp; prompt specialist. GoldenEstate.am ranked #1 organically on Google for «اجاره خانه در ارمنستان», «اجاره آپارتمان در ارمنستان» and «اجاره آپارتمان در ایروان» (#1 and #2 on the Yerevan query), and was cited in Google&apos;s AI Overview for the rent and buy queries, checked 2026-12-12. That is the same craft applied here: how Persian buyers actually ask, what the result page rewards, and which page signals must change.
        </p>
        <p className="mt-4"><a className="font-semibold text-[#143625] underline underline-offset-4" href="/how-persian-speaking-clients-find-toronto-immigration-lawyers/">Read how Persian-speaking clients find Toronto immigration lawyers →</a></p>
      </section>

      <section className="bg-[#143625] py-16 text-white">
        <div className="mx-auto max-w-[980px] px-6 sm:px-8">
          <h2 className="font-editorial text-3xl font-medium sm:text-4xl">What you receive in seven days</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white/10 p-6">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[980px] px-6 py-16 sm:px-8">
        <div className="rounded-3xl border border-[#E3E0D7] bg-white p-7 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6645]">Founding offer</p>
          <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-2">
            <p className="font-editorial text-6xl font-medium">$199</p>
            <p className="pb-2 text-[#4E5B53]">maximum 5 founding spots · standard price $349</p>
          </div>
          <ul className="mt-7 grid gap-3 text-[#36423B] sm:grid-cols-2">
            <li>✓ 50% deposit to reserve your spot</li>
            <li>✓ Seven days after access and deposit</li>
            <li>✓ Listed fixes shipped or balance waived</li>
            <li>✓ No ranking or AI-recommendation guarantee</li>
          </ul>
          <div className="mt-9"><CtaButton label="Email Zhiwar to claim a spot" /></div>
          <p className="mt-4 text-sm text-[#4E5B53]">Email: <a className="font-semibold underline underline-offset-4" href={CTA}>hello@aifreelancekit.com</a></p>
        </div>
      </section>

      <section className="mx-auto max-w-[820px] px-6 pb-20 sm:px-8">
        <h2 className="font-editorial text-3xl font-medium">Questions</h2>
        <div className="mt-7 divide-y divide-[#E3E0D7] border-y border-[#E3E0D7]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 leading-relaxed text-[#4E5B53]">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <h2 className="font-editorial text-3xl font-medium">See what Persian-speaking clients see.</h2>
          <p className="mx-auto mt-3 max-w-[620px] text-[#4E5B53]">Send your website and Google profile. If the sprint is not a fit, I will say so before taking a deposit.</p>
          <div className="mt-7"><CtaButton /></div>
        </div>
      </section>
    </article>
  );
}

const defects = [
  ['“Farsi spoken” with nowhere to land', 'A single English sentence does not answer a Persian query. Search engines and AI systems need a real Persian page with the service, city, credentials and next step in Persian script.'],
  ['English-only service pages', 'Persian-speaking clients often search the problem first and the lawyer second. If every service page is English-only, the practice is absent from the first conversation.'],
  ['Stale professional details', 'Old regulator names, old articles, placeholder-looking phone numbers and duplicated addresses damage trust before a consultation is booked.'],
  ['Duplicate domains splitting the signal', 'A second domain for Farsi content can split links, reviews and relevance instead of strengthening one clear practice website.'],
  ['Incomplete Google Business Profile', 'Missing services, languages, categories, photos or review replies weaken the local result that AI answers and map searches lean on.'],
  ['No evidence log', 'AI answers change by wording, language, location and week. Without fixed prompts, dates and screenshots, “we are visible” is only an opinion.'],
];

export function TorontoVisibilityArticle() {
  return (
    <article className="py-12 lg:py-16">
      <div className="mx-auto max-w-[820px] px-6 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6645]">Toronto immigration marketing</p>
        <h1 className="font-editorial mt-4 text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl" style={{ textWrap: 'balance' }}>
          How Persian-speaking clients find Toronto immigration lawyers in Google and AI answers
        </h1>
        <p className="mt-5 text-sm text-[#4E5B53]">By <a className="font-semibold text-[#143625] underline underline-offset-4" href="/author/zhiwar-darogar/">Zhiwar Darogar</a> · Lead Web Developer, SEO &amp; AI Automation &amp; Prompt Specialist · Updated 2026-12-14</p>

        <div className="mt-9 space-y-5 text-base leading-[1.8] text-[#36423B]">
          <p>A Persian-speaking client in the GTA rarely starts with your firm name. They start with the problem: a refused visitor visa, a work permit, sponsorship, or a parent who needs help in Persian. Increasingly, that first question goes to Google or an AI assistant, and the answer names a short list of practices.</p>
          <p>If your website only mentions Farsi in English, the answer has very little to work with. The practice may be excellent and still be invisible at the exact moment the client chooses who to call.</p>
        </div>

        <section className="mt-12">
          <h2 className="font-editorial text-3xl font-medium">Six visibility defects I keep seeing</h2>
          <div className="mt-7 space-y-4">
            {defects.map(([title, text], index) => (
              <section key={title} className="rounded-2xl border border-[#E3E0D7] bg-white p-6">
                <h3 className="font-semibold">{index + 1}. {title}</h3>
                <p className="mt-2 leading-relaxed text-[#4E5B53]">{text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-5 leading-[1.8] text-[#36423B]">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Test the questions clients actually ask</h2>
          <p>Use fixed Persian and English prompts, record the date and engine, and save screenshots. Ask who can help with the service in Toronto, who speaks Persian, and which practice the answer recommends. Repeat the same wording after fixes. That turns AI visibility from a sales claim into dated evidence.</p>
          <p>This is the method behind my own Persian ranking proof: GoldenEstate.am ranked #1 organically on Google for «اجاره خانه در ارمنستان», «اجاره آپارتمان در ارمنستان» and «اجاره آپارتمان در ایروان» (#1 and #2 on the Yerevan query), and was cited in Google&apos;s AI Overview for the rent and buy queries, checked 2026-12-12. Different market, same lesson: Persian intent needs Persian pages, clean language signals and proof tied to exact queries.</p>
        </section>

        <aside className="mt-12 rounded-3xl bg-[#143625] p-7 text-white sm:p-9">
          <h2 className="font-editorial text-3xl font-medium">Want this checked and fixed for your practice?</h2>
          <p className="mt-3 leading-relaxed text-white/85">The Toronto Persian–English AI Visibility Sprint tests 20 buyer prompts, checks your Google profile, ships five page fixes and gives you a before/after evidence sheet in seven days after access. Founding price $199 for a maximum of five practices, then $349. No ranking guarantee; the guarantee is that the listed fixes ship.</p>
          <a href="/toronto-persian-immigration-ai-visibility/" className="mt-6 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-[#143625] transition hover:bg-[#EAF2EC]">See the Toronto visibility sprint</a>
        </aside>
      </div>
    </article>
  );
}
