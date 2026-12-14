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

export function TorontoVisibilityLanding({ lang = 'en' }: { lang?: 'en' | 'fa' }) {
  if (lang === 'fa') return <TorontoVisibilityLandingFa />;
  return (
    <article className="bg-[#F8F7F4] text-[#151D18]">
      <section className="mx-auto max-w-[980px] px-6 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6645]">Toronto / GTA · Immigration lawyers &amp; RCICs</p>
        <p className="mt-3 text-sm"><a className="font-semibold underline underline-offset-4" href="/fa/toronto-persian-immigration-ai-visibility/">نسخه فارسی</a></p>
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

export function TorontoVisibilityArticle({ lang = 'en' }: { lang?: 'en' | 'fa' }) {
  if (lang === 'fa') return <TorontoVisibilityArticleFa />;
  return (
    <article className="py-12 lg:py-16">
      <div className="mx-auto max-w-[820px] px-6 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6645]">Toronto immigration marketing</p>
        <p className="mt-3 text-sm"><a className="font-semibold underline underline-offset-4" href="/fa/how-persian-speaking-clients-find-toronto-immigration-lawyers/">نسخه فارسی</a></p>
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

const deliverablesFa = [
  ['تست ۲۰ پرسش واقعی مشتری', 'پرسش‌های ثابت فارسی و انگلیسی که مشتریان واقعی از گوگل و دستیارهای هوش مصنوعی می‌پرسند، با تاریخ و اسکرین‌شات.'],
  ['برگه مدرک قبل و بعد', 'دقیقاً کجا دیده می‌شوید، کجا رقیب پیشنهاد می‌شود و بعد از اصلاح‌ها چه چیزی تغییر کرده است.'],
  ['بررسی پروفایل گوگل کسب‌وکار', 'دسته‌بندی، خدمات، زبان‌ها، ساعت کاری، عکس‌ها، دیدگاه‌ها و نقص‌هایی که دیده‌شدن محلی را ضعیف می‌کنند.'],
  ['پنج اصلاح منتشرشده روی صفحه‌ها', 'عنوان، تیتر، متن خدمات، ساختار اسکیما و پرسش‌های رایج و سیگنال‌های زبان در پنج صفحه اولویت‌دار اصلاح می‌شود.'],
  ['نقشه لینک داخلی', 'مسیر روشن از صفحه‌های خدمات فارسی و انگلیسی به صفحه مشاوره، تا موتور جستجو بفهمد چه خدمتی می‌فروشید.'],
  ['تحویل و توضیح ۳۰ دقیقه‌ای', 'چه چیزی تغییر کرد، چه چیزی را زیر نظر بگیرید و اصلاح بعدی چیست. بدون تکلیف مبهمِ گزارش حسابرسی.'],
];

const faqsFa = [
  ['آیا رتبه یا پیشنهادشدن در پاسخ هوش مصنوعی را تضمین می‌کنید؟', 'نه. هیچ‌کس گوگل یا پاسخ‌های هوش مصنوعی را کنترل نمی‌کند. تضمین من این است که اصلاح‌های مشخص، هفت روز پس از دسترسی و پیش‌پرداخت منتشر شوند؛ وگرنه مانده مبلغ را نمی‌پردازید.'],
  ['از من چه چیزی لازم دارید؟', 'دسترسی وب‌سایت و پروفایل گوگل کسب‌وکار، خدمات اصلی و تأیید متن فارسی. شمارش هفت روز از زمانی شروع می‌شود که دسترسی و پیش‌پرداخت ۵۰٪ آماده باشد.'],
  ['آیا وب‌سایت کامل فارسی هم شامل آن است؟', 'نه. این اسپرینت پنج صفحه اولویت‌دار و سیگنال‌های دیده‌شدن پیرامون آن‌ها را اصلاح می‌کند. بازنویسی کامل صفحه فرود فارسی یا پروژه ترجمه بزرگ‌تر جداگانه قیمت‌گذاری می‌شود.'],
  ['این خدمت برای چه کسی است؟', 'وکیل‌ها و مشاوران مهاجرت RCIC در تورنتو و GTA که به مشتری فارسی‌زبان خدمت می‌دهند یا می‌خواهند بدهند، اما در جستجوی فارسی یا پاسخ‌های هوش مصنوعی سخت پیدا می‌شوند.'],
  ['چرا فقط پنج جای شروع؟', 'خودم شخصاً عصرها تحویل می‌دهم و هر اسپرینت را اندازه می‌گیرم. پنج جا باعث می‌شود تحویل داخل دامنه و زمان وعده‌داده‌شده بماند.'],
];

function TorontoVisibilityLandingFa() {
  return (
    <article dir="rtl" lang="fa" className="bg-[#F8F7F4] text-[#151D18]">
      <section className="mx-auto max-w-[980px] px-6 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
        <p className="text-sm font-bold text-[#2E6645]">تورنتو / GTA · وکیل‌های مهاجرت و مشاوران RCIC</p>
        <p className="mt-3 text-sm"><a className="font-semibold underline underline-offset-4" href="/toronto-persian-immigration-ai-visibility/">English version</a></p>
        <h1 className="font-editorial mt-5 max-w-[880px] text-4xl font-medium leading-[1.35] sm:text-6xl">
          مشتری فارسی‌زبان از گوگل و هوش مصنوعی می‌پرسد چه کسی را استخدام کند. مطمئن شوید نام دفتر شما در پاسخ هست.
        </h1>
        <p className="mt-6 max-w-[760px] text-lg leading-[2] text-[#4E5B53] sm:text-xl">
          اسپرینت هفت‌روزه دیده‌شدن فارسی و انگلیسی در هوش مصنوعی برای دفترهای مهاجرت تورنتو: پرسش‌های واقعی مشتری تست می‌شود، مدرک تاریخ‌دار می‌گیرید و پنج اصلاح دیده‌شدن برایتان منتشر می‌شود.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <CtaButton label="رزرو جای شروع" />
          <p className="text-sm font-medium text-[#4E5B53]"><strong className="text-[#151D18]">۱۹۹ دلار قیمت شروع</strong> · حداکثر ۵ جا · بعد از آن ۳۴۹ دلار</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {['۲۰ پرسش فارسی و انگلیسی', '۵ اصلاح منتشرشده، نه فقط فهرست‌شده', '۷ روز پس از دسترسی'].map((item) => (
            <div key={item} className="rounded-2xl border border-[#E3E0D7] bg-white px-5 py-4 font-semibold">{item}</div>
          ))}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-[980px] gap-10 px-6 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-editorial text-3xl font-medium leading-[1.5] sm:text-4xl">مشکل معمولاً برای صاحب دفتر نامرئی است.</h2>
            <p className="mt-5 leading-[2] text-[#4E5B53]">ممکن است سایت شما فقط در یک جمله انگلیسی بگوید «فارسی صحبت می‌شود»، صفحه خدمات فارسی نداشته باشد، نام قدیمی نهاد ناظر را نشان بدهد، دامنه تکراری داشته باشد یا پروفایل گوگلش به موتور جستجو نگوید دقیقاً چه خدمات مهاجرتی ارائه می‌دهید. مشتری فارسی‌زبان به فارسی می‌پرسد، پاسخ هوش مصنوعی نام شخص دیگری را می‌آورد و شما مشاوره ازدست‌رفته را هرگز نمی‌بینید.</p>
          </div>
          <ul className="space-y-3 text-[#36423B]">
            {['ادعای فارسی، اما بدون صفحه فارسی برای پیدا شدن', 'صفحه اصلی فقط انگلیسی برای نیت جستجوی فارسی', 'جزئیات حرفه‌ای اشتباه یا قدیمی', 'خدمات و زبان‌های پروفایل گوگل ناقص', 'بدون مدرک تاریخ‌دار از نحوه معرفی شما در پاسخ‌های هوش مصنوعی'].map((item) => (
              <li key={item} className="rounded-xl bg-[#F8F7F4] px-5 py-4 leading-[1.9]">✕&nbsp; {item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-[980px] px-6 py-16 sm:px-8">
        <p className="text-sm font-bold text-[#2E6645]">مدرک، با عبارت جستجو و تاریخ</p>
        <h2 className="font-editorial mt-3 text-3xl font-medium leading-[1.5] sm:text-4xl">کار بومی جستجوی فارسی، نه GEO عمومی.</h2>
        <p className="mt-5 max-w-[820px] leading-[2] text-[#4E5B53]">
          من <a className="font-semibold text-[#143625] underline underline-offset-4" href="/fa/author/zhiwar-darogar/">ژیوار دروگر</a> هستم، توسعه‌دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی. GoldenEstate.am برای «اجاره خانه در ارمنستان»، «اجاره آپارتمان در ارمنستان» و «اجاره آپارتمان در ایروان» در گوگل رتبه یک ارگانیک گرفت، در عبارت ایروان رتبه‌های یک و دو را داشت و در AI Overview گوگل برای عبارت‌های اجاره و خرید منبع شد؛ بررسی‌شده در ۲۰۲۶-۱۲-۱۲. اینجا همان مهارت به کار می‌رود: خریدار فارسی‌زبان واقعاً چطور می‌پرسد، صفحه نتایج به چه چیزی پاداش می‌دهد و کدام سیگنال‌های صفحه باید عوض شوند.
        </p>
        <p className="mt-4"><a className="font-semibold text-[#143625] underline underline-offset-4" href="/fa/how-persian-speaking-clients-find-toronto-immigration-lawyers/">بخوانید مشتری فارسی‌زبان چطور وکیل مهاجرت تورنتو پیدا می‌کند ←</a></p>
      </section>
      <section className="bg-[#143625] py-16 text-white">
        <div className="mx-auto max-w-[980px] px-6 sm:px-8">
          <h2 className="font-editorial text-3xl font-medium leading-[1.5] sm:text-4xl">در هفت روز چه دریافت می‌کنید</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deliverablesFa.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white/10 p-6">
                <h3 className="font-semibold leading-[1.8]">{title}</h3>
                <p className="mt-2 text-sm leading-[1.9] text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[980px] px-6 py-16 sm:px-8">
        <div className="rounded-3xl border border-[#E3E0D7] bg-white p-7 sm:p-10">
          <p className="text-sm font-bold text-[#2E6645]">پیشنهاد شروع</p>
          <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-2">
            <p className="font-editorial text-6xl font-medium">$199</p>
            <p className="pb-2 text-[#4E5B53]">حداکثر ۵ جای شروع · قیمت عادی ۳۴۹ دلار</p>
          </div>
          <ul className="mt-7 grid gap-3 leading-[1.9] text-[#36423B] sm:grid-cols-2">
            <li>✓ پیش‌پرداخت ۵۰٪ برای رزرو جا</li>
            <li>✓ هفت روز پس از دسترسی و پیش‌پرداخت</li>
            <li>✓ اصلاح‌های مشخص منتشر می‌شوند یا مانده مبلغ بخشیده می‌شود</li>
            <li>✓ بدون تضمین رتبه یا پیشنهادشدن در هوش مصنوعی</li>
          </ul>
          <div className="mt-9"><CtaButton label="برای رزرو جا به ژیوار ایمیل بزنید" /></div>
          <p className="mt-4 text-sm text-[#4E5B53]">ایمیل: <a className="font-semibold underline underline-offset-4" href={CTA}>hello@aifreelancekit.com</a></p>
        </div>
      </section>
      <section className="mx-auto max-w-[820px] px-6 pb-20 sm:px-8">
        <h2 className="font-editorial text-3xl font-medium">پرسش‌ها</h2>
        <div className="mt-7 divide-y divide-[#E3E0D7] border-y border-[#E3E0D7]">
          {faqsFa.map(([q, a]) => (
            <details key={q} className="py-5">
              <summary className="cursor-pointer font-semibold leading-[1.9]">{q}</summary>
              <p className="mt-3 leading-[2] text-[#4E5B53]">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <h2 className="font-editorial text-3xl font-medium leading-[1.5]">ببینید مشتری فارسی‌زبان چه می‌بیند.</h2>
          <p className="mx-auto mt-3 max-w-[620px] leading-[2] text-[#4E5B53]">وب‌سایت و پروفایل گوگلتان را بفرستید. اگر اسپرینت مناسب نباشد، پیش از گرفتن پیش‌پرداخت می‌گویم.</p>
          <div className="mt-7"><CtaButton label="رزرو جای شروع" /></div>
        </div>
      </section>
    </article>
  );
}

const defectsFa = [
  ['«فارسی صحبت می‌شود» بدون صفحه مقصد', 'یک جمله انگلیسی به پرسش فارسی پاسخ نمی‌دهد. موتورهای جستجو و سامانه‌های هوش مصنوعی به صفحه واقعی فارسی نیاز دارند که خدمت، شهر، اعتبار و قدم بعدی را با خط فارسی نشان بدهد.'],
  ['صفحه‌های خدمات فقط انگلیسی', 'مشتری فارسی‌زبان اغلب اول مشکل را جستجو می‌کند و بعد وکیل را. اگر همه صفحه‌های خدمات فقط انگلیسی باشند، دفتر در اولین گفتگو غایب است.'],
  ['جزئیات حرفه‌ای قدیمی', 'نام قدیمی نهاد ناظر، مقاله‌های قدیمی، شماره تلفن شبیه نمونه آماده و آدرس‌های تکراری، پیش از رزرو مشاوره اعتماد را خراب می‌کنند.'],
  ['دامنه‌های تکراری که سیگنال را پخش می‌کنند', 'دامنه دوم برای محتوای فارسی می‌تواند لینک‌ها، دیدگاه‌ها و ارتباط موضوعی را پخش کند، به جای اینکه یک وب‌سایت روشن دفتر را قوی کند.'],
  ['پروفایل ناقص گوگل کسب‌وکار', 'خدمات، زبان‌ها، دسته‌بندی، عکس یا پاسخ دیدگاهِ جاافتاده، نتیجه محلی را ضعیف می‌کند؛ همان نتیجه‌ای که پاسخ‌های هوش مصنوعی و جستجوی نقشه به آن تکیه می‌کنند.'],
  ['بدون دفتر ثبت مدرک', 'پاسخ‌های هوش مصنوعی با عبارت، زبان، مکان و هفته عوض می‌شوند. بدون پرسش ثابت، تاریخ و اسکرین‌شات، «ما دیده می‌شویم» فقط یک نظر است.'],
];

function TorontoVisibilityArticleFa() {
  return (
    <article dir="rtl" lang="fa" className="py-12 lg:py-16">
      <div className="mx-auto max-w-[820px] px-6 sm:px-8">
        <p className="text-sm font-bold text-[#2E6645]">بازاریابی مهاجرت تورنتو</p>
        <p className="mt-3 text-sm"><a className="font-semibold underline underline-offset-4" href="/how-persian-speaking-clients-find-toronto-immigration-lawyers/">English version</a></p>
        <h1 className="font-editorial mt-4 text-4xl font-medium leading-[1.5] sm:text-5xl">
          مشتری فارسی‌زبان چطور در گوگل و پاسخ‌های هوش مصنوعی وکیل مهاجرت تورنتو پیدا می‌کند
        </h1>
        <p className="mt-5 text-sm leading-[1.9] text-[#4E5B53]">نوشته <a className="font-semibold text-[#143625] underline underline-offset-4" href="/fa/author/zhiwar-darogar/">ژیوار دروگر</a> · توسعه‌دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی · به‌روزرسانی ۲۰۲۶-۱۲-۱۴</p>
        <div className="mt-9 space-y-5 text-base leading-[2] text-[#36423B]">
          <p>مشتری فارسی‌زبان در GTA به‌ندرت با نام دفتر شما شروع می‌کند. با مشکل شروع می‌کند: ویزای بازدید ردشده، مجوز کار، اسپانسرشیپ، یا پدر و مادری که به کمک فارسی نیاز دارد. این پرسش اول بیشتر و بیشتر به گوگل یا دستیار هوش مصنوعی می‌رود و پاسخ، فهرست کوتاهی از دفترها را نام می‌برد.</p>
          <p>اگر وب‌سایت شما فقط به انگلیسی از فارسی نام ببرد، پاسخ ماده زیادی برای کار ندارد. دفتر ممکن است عالی باشد و باز هم دقیقاً در لحظه انتخاب مشتری برای تماس، نامرئی بماند.</p>
        </div>
        <section className="mt-12">
          <h2 className="font-editorial text-3xl font-medium leading-[1.5]">شش نقص دیده‌شدن که مدام می‌بینم</h2>
          <div className="mt-7 space-y-4">
            {defectsFa.map(([title, text], index) => (
              <section key={title} className="rounded-2xl border border-[#E3E0D7] bg-white p-6">
                <h3 className="font-semibold leading-[1.9]">{index + 1}. {title}</h3>
                <p className="mt-2 leading-[2] text-[#4E5B53]">{text}</p>
              </section>
            ))}
          </div>
        </section>
        <section className="mt-12 space-y-5 leading-[2] text-[#36423B]">
          <h2 className="font-editorial text-3xl font-medium leading-[1.5] text-[#151D18]">پرسش‌هایی را تست کنید که مشتری واقعاً می‌پرسد</h2>
          <p>از پرسش‌های ثابت فارسی و انگلیسی استفاده کنید، تاریخ و موتور را ثبت کنید و اسکرین‌شات نگه دارید. بپرسید چه کسی در تورنتو برای این خدمت کمک می‌کند، چه کسی فارسی صحبت می‌کند و پاسخ کدام دفتر را پیشنهاد می‌دهد. بعد از اصلاح‌ها همان عبارت را تکرار کنید. این کار دیده‌شدن در هوش مصنوعی را از ادعای فروش به مدرک تاریخ‌دار تبدیل می‌کند.</p>
          <p>این همان روش پشت مدرک رتبه فارسی خودم است: GoldenEstate.am برای «اجاره خانه در ارمنستان»، «اجاره آپارتمان در ارمنستان» و «اجاره آپارتمان در ایروان» در گوگل رتبه یک ارگانیک گرفت، در عبارت ایروان رتبه‌های یک و دو را داشت و در AI Overview گوگل برای عبارت‌های اجاره و خرید منبع شد؛ بررسی‌شده در ۲۰۲۶-۱۲-۱۲. بازار متفاوت است، درس یکی است: نیت فارسی به صفحه فارسی، سیگنال زبان تمیز و مدرک گره‌خورده به عبارت دقیق نیاز دارد.</p>
        </section>
        <aside className="mt-12 rounded-3xl bg-[#143625] p-7 text-white sm:p-9">
          <h2 className="font-editorial text-3xl font-medium leading-[1.5]">می‌خواهید این بررسی و اصلاح برای دفتر شما انجام شود؟</h2>
          <p className="mt-3 leading-[2] text-white/85">اسپرینت دیده‌شدن فارسی و انگلیسی تورنتو ۲۰ پرسش مشتری را تست می‌کند، پروفایل گوگل را بررسی می‌کند، پنج اصلاح صفحه منتشر می‌کند و برگه مدرک قبل و بعد را هفت روز پس از دسترسی می‌دهد. قیمت شروع ۱۹۹ دلار برای حداکثر پنج دفتر، بعد از آن ۳۴۹ دلار. بدون تضمین رتبه؛ تضمین این است که اصلاح‌های مشخص منتشر شوند.</p>
          <a href="/fa/toronto-persian-immigration-ai-visibility/" className="mt-6 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-[#143625] transition hover:bg-[#EAF2EC]">اسپرینت دیده‌شدن تورنتو را ببینید</a>
        </aside>
      </div>
    </article>
  );
}
