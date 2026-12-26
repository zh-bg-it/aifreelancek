const evidence = [
  { query: "اجاره خانه در ارمنستان", meaning: "Renting a home in Armenia", result: "The platform ranked #1 organically and was cited as a source in Google AI Overview.", date: "Checked 2026-12-12" },
  { query: "اجاره آپارتمان در ارمنستان", meaning: "Renting an apartment in Armenia", result: "The platform ranked #1 organically.", date: "Checked 2026-12-12" },
  { query: "اجاره آپارتمان در ایروان", meaning: "Renting an apartment in Yerevan", result: "The platform held positions #1 and #2.", date: "Checked 2026-12-12" },
  { query: "خرید خانه در ارمنستان", meaning: "Buying a home in Armenia", result: "The platform ranked #2 organically and was cited as a source in Google AI Overview.", date: "Checked 2026-12-21" },
  { query: "لوازم آزمایشگاهی در سنندج", meaning: "Laboratory supplies in Sanandaj", result: "Baharestangro.ir appeared on the first page and was named first among Sanandaj suppliers in Google AI Overview.", date: "Checked 2026-12-12" },
];

const screenshots = [
  ["search-console-blurred-01", "Six month Search Console performance", "The real estate platform in Google Search Console, 15 June to 14 December 2026: 10.3K clicks, 173K impressions, 6% average CTR and 8.6 average position."],
  ["search-console-blurred-02", "Recent three month performance", "The recent three months show 4.65K clicks, 70.4K impressions, 6.6% average CTR and 9.1 average position."],
  ["search-console-blurred-03", "Top ranking queries", "Buyer intent Persian queries at position 1.0, with 52.8% and 61.3% CTR on the two site search terms at the top of the table."],
  ["search-console-blurred-04", "Top performing landing pages", "Persian, English and Armenian category pages lead the traffic, with strong CTR on commercial and rental pages."],
  ["search-console-blurred-05", "Search Console Insights, last 28 days", "Insights recorded 1.25K clicks and 19.3K impressions in 28 days, with the Persian home and rental pages trending up."],
  ["search-console-blurred-06", "Top queries leading to the site", "The top queries are Persian home buying and renting searches, led by the site search terms."],
  ["search-console-blurred-07", "Trending up queries", "Trending Persian queries gained clicks from a previous base of zero in the Insights comparison."],
  ["search-console-blurred-08", "Generative AI search features", "In Google generative AI features the site earned 149 clicks from 1.64K impressions at 9.1% average CTR."],
  ["search-console-blurred-09", "Pages cited in AI search", "Rental, business and Persian home pages are among the pages surfaced in generative AI search."],
  ["search-console-blurred-10", "Core Web Vitals on mobile", "Mobile Core Web Vitals show 1,350 good URLs, with zero poor and zero needing improvement."],
  ["search-console-blurred-11", "Page indexing at scale", "Search Console shows about 16K indexed pages across the multilingual property site."],
  ["search-console-blurred-12", "Indexing reasons in detail", "The detailed indexing report separates canonical alternates, redirects and old URLs from real errors, so fixes stay targeted."],
];

const sites = [
  ["A multilingual real estate platform in Armenia", "", "I build and run the platform, its listing pages, technical SEO, Persian content and automation. At the December 2026 check it carried about 1,034 sale listings and 914 rental listings."],
  ["A web agency site", "", "I lead web development and write the main SEO and web design guides. I also build the prompt systems used for content and customer work."],
  ["A classifieds marketplace", "", "I work on the classifieds marketplace end to end, from page structure and design to SEO and prompt systems."],
  ["A Persian community and classifieds portal", "", "I build the Persian community and classifieds portal, with its content structure, design and SEO."],
  ["Baharestangro.ir", "https://baharestangro.ir", "I run the company site for laboratory, medical and agriculture products, including product pages, Persian content, prices and SEO."],
  ["AI Freelance Kit", "https://aifreelancekit.com", "I founded and edit this site. I built 19 guides, the Prompt Workbench and the rate calculator, and I write the prompt systems from real work."],
];

const tools = ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "MySQL", "Python", "GA4", "Google Search Console", "Ahrefs", "SEMrush", "Screaming Frog", "Elementor", "Claude Code", "Codex", "n8n", "LLM APIs", "MCP", "AI agents", "REST APIs", "Git and GitHub", "SQL"];

export function PortfolioPage({ onNavigate }: { onNavigate: (path: string, hash?: string) => void }) {
  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-[920px] mx-auto px-6 sm:px-8">
        <button type="button" onClick={() => onNavigate("/author/zhiwar-darogar/")} className="text-xs font-semibold text-[#143625] underline underline-offset-4">About me</button>
        <header className="mt-8 pb-10 border-b border-[#E3E0D7]">
          <p className="text-xs font-semibold text-[#2E6645] mb-3">Zhiwar Darogar</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-medium tracking-tight text-[#151D18] leading-[1.08]">My portfolio, with the evidence beside it</h1>
          <p className="mt-6 text-lg text-[#4E5B53] leading-relaxed">I am a lead web developer, SEO and AI automation and prompt specialist. I build live websites, fix their search structure, write the pages people actually search for, and connect the work to simple automation. This page shows the sites, the exact searches, the dates and the tools. I keep each claim tied to something you can open or check.</p>
          <p className="mt-4 text-base text-[#4E5B53] leading-relaxed">I have owned technical SEO on a site with more than 500 pages for over two years. I built 6 live web systems and 2 custom AI skills for listing imports, WhatsApp outreach, CRM, finance, planning and content workflows, and I secured five to seven media placements through my own pitching in the last twelve months.</p>
        </header>

        <section className="mt-12">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Ranking evidence</h2>
          <p className="mt-4 text-[#4E5B53] leading-relaxed">These cards explain what the owner screenshots showed on 2026-12-12. Rankings can move by place, device and date, so I give the exact Persian query and the check date with every result. I do not turn an AI Overview mention into an organic ranking claim.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {evidence.map((item) => (
              <figure key={item.query} className="bg-white border border-[#E3E0D7] rounded-xl p-5 shadow-sm">
                <figcaption className="text-xs font-semibold uppercase tracking-wide text-[#2E6645]">Screenshot evidence summary</figcaption>
                <p dir="rtl" lang="fa" className="mt-4 text-xl font-semibold text-[#151D18]">{item.query}</p>
                <p className="mt-1 text-sm text-[#4E5B53]">{item.meaning}</p>
                <div className="mt-5 rounded-lg bg-[#F8F7F4] border border-[#E3E0D7] p-4">
                  <p className="text-sm leading-relaxed text-[#36423B]">{item.result}</p>
                  <p className="mt-3 text-xs font-semibold text-[#2E6645]">{item.date}</p>
                </div>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Search Console screenshots</h2>
          <p className="mt-4 text-[#4E5B53] leading-relaxed">These are the actual screenshots from my SEO report for the real estate platform and the web agency site, prepared on 17 December 2026. I run the site end to end, so the numbers below are the result of the same work described on this page: technical SEO, Persian landing pages, internal links, structured data and steady content fixes. Tap any screenshot to open it full size.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {screenshots.map(([file, title, caption]) => (
              <figure key={file} className="bg-white border border-[#E3E0D7] rounded-xl p-4 shadow-sm">
                <a href={`/images/portfolio/${file}.svg`} target="_blank" rel="noopener noreferrer">
                  <img src={`/images/portfolio/${file}.svg`} alt={`${title}. ${caption}`} loading="lazy" className="w-full rounded-lg border border-[#E3E0D7]" />
                </a>
                <figcaption className="mt-4">
                  <span className="block font-semibold text-[#151D18]">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#4E5B53]">{caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 leading-relaxed text-[#36423B]">The same report covered a full technical audit of the web agency site: all 212 multilingual URLs returned 200 OK, broken internal links and missing meta descriptions were fixed to zero, canonical, heading and JSON-LD errors were cleared, and average server response improved from 379 ms to 200 ms.</p>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Recent growth work</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-[#36423B]">
            <p>In my 25 December 2026 report, the classifieds marketplace grew clicks by 110 percent in 28 days, reached 1,613 clicks and 32,604 impressions, with about 42,800 indexed pages and 414 clicks from AI search.</p>
            <p>I contact businesses and shops, bring them to our new platform and offer them business packages for the site. I mined 747 business pages across 15 categories and built a directory of 382 stores and 142 brands.</p>
            <p>I ran Google Ads and Meta ad campaigns myself. I also monitored Meta, YouTube and Instagram video campaigns, checked Insights and stopped low performing ads to protect the budget.</p>
            <p>The real estate platform reached 10,343 clicks and 127,967 impressions in 6 months, with first place rankings for our main queries, first place visibility in generative AI answers, 100 percent green Core Web Vitals and 9.1 percent CTR in AI results.</p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Sites I build and run</h2>
          <p className="mt-4 text-[#4E5B53] leading-relaxed">My work on these sites goes past advice. I design pages, build features, fix technical problems, plan keywords, write or shape content, and keep the systems running.</p>
          <div className="mt-7 space-y-4">
            {sites.map(([name, url, text]) => (
              <section key={name} className="bg-white border border-[#E3E0D7] rounded-xl p-5">
                {url ? <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#143625] underline underline-offset-4">{name}</a> : <span className="font-semibold text-[#143625]">{name}</span>}
                <p className="mt-2 leading-relaxed text-[#36423B]">{text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Published writing</h2>
          <div className="mt-7 space-y-4">
            <section className="bg-white border border-[#E3E0D7] rounded-xl p-5">
              <a href="https://bewrit.com/five-places-ai-quietly-enters-a-freelance-writing-project/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#143625] underline underline-offset-4">5 Places AI Quietly Enters a Freelance Writing Project</a>
              <p className="mt-1 text-sm text-[#4E5B53]">BeWrit, 22 December 2026</p>
              <p className="mt-2 leading-relaxed text-[#36423B]">I wrote about the five places AI enters a freelance writing project before the draft, from the client brief to the final edit, and the rule I use at each place to keep the voice mine.</p>
            </section>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">How I work</h2>
          <div className="mt-6 space-y-5 leading-[1.8] text-[#36423B]">
            <p>I start with the search itself. I check the words buyers use, the pages Google already rewards, and the answer an AI system can read without guessing. Then I fix the page that should win that search. That can mean a clearer title, a real service page in the buyer language, stronger internal links, cleaner schema, a visible phone route, or removing duplicate pages that split trust.</p>
            <p>After the page work, I connect the repeat jobs. I write scripts and automations that call APIs, move data, prepare content and check pages. The point is simple. A small team should not spend every day on work a reliable system can do.</p>
            <p>I also write. My guides on this site show how I turn real client problems into clear steps, prompts and checks. You can read the work before you hire me.</p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-[#151D18]">Tools I use</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tools.map((tool) => <li key={tool} className="rounded-full border border-[#D8D3C6] bg-white px-3 py-1.5 text-sm text-[#36423B]">{tool}</li>)}
          </ul>
        </section>

        <section className="mt-14 rounded-xl bg-[#143625] p-6 text-white">
          <h2 className="font-editorial text-3xl font-medium">Want this work on your site?</h2>
          <p className="mt-3 leading-relaxed text-white/85">Send me your site and the search you want to win. I will look at the page, the keyword and the evidence before I suggest a fix.</p>
          <a href="mailto:zhiwar@aifreelancekit.com" className="mt-5 inline-block rounded-full bg-white px-5 py-2.5 font-semibold text-[#143625]">zhiwar@aifreelancekit.com</a>
        </section>
      </div>
    </article>
  );
}
