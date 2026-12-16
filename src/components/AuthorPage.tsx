import { ArrowLeft, ArrowRight } from "lucide-react";

interface AuthorPageProps {
  lang: "en" | "fa";
  onNavigate: (path: string, hash?: string) => void;
}

interface PortfolioEntry {
  name: string;
  url: string;
  text: string;
}

const EN_PORTFOLIO: PortfolioEntry[] = [
  {
    name: "GoldenSite.am",
    url: "https://www.goldensite.am",
    text: "Web design & AI automation agency site; lead web developer and main author of its SEO/web-design guides. Design, development, SEO and AI prompt systems.",
  },
  {
    name: "GoldenEstate.am",
    url: "https://goldenestate.am",
    text: "Multilingual real-estate platform for Armenia (1,000+ sale and 900+ rental listings); design, SEO, content and AI/WhatsApp automation. Ranks #1 organically on Google for the Persian rental queries «اجاره خانه در ارمنستان», «اجاره آپارتمان در ارمنستان» and «اجاره آپارتمان در ایروان» (renting a home / apartment in Armenia / Yerevan; #1 and #2 on the Yerevan query), and is cited in Google's AI Overview for the rent and buy queries, checked 2026-12-12.",
  },
  {
    name: "Govazdner.am",
    url: "https://govazdner.am",
    text: "Online classifieds marketplace for Armenians worldwide; design, SEO and prompt systems.",
  },
  {
    name: "Iranian.am",
    url: "https://iranian.am",
    text: "New Persian-language community portal and classifieds for Iranians in Armenia; design, SEO and content.",
  },
  {
    name: "Baharestangro.ir",
    url: "https://baharestangro.ir",
    text: "Corporate site for a Sanandaj laboratory and medical supply company; design and SEO. First page of Google for its trade keyword «خرید لوازم آزمایشگاهی سنندج» and named first among Sanandaj suppliers in Google's AI Overview for «لوازم آزمایشگاهی در سنندج», checked 2026-12-12.",
  },
  {
    name: "AI Freelance Kit",
    url: "https://aifreelancekit.com",
    text: "Founder and editor; 19 field-tested guides, Prompt Workbench and rate calculator, built and written end to end.",
  },
];

const FA_PORTFOLIO: PortfolioEntry[] = [
  {
    name: "GoldenSite.am",
    url: "https://www.goldensite.am",
    text: "سایت آژانس طراحی وب و اتوماسیون هوش مصنوعی؛ توسعه دهنده ارشد وب و نویسنده اصلی راهنما های سئو و طراحی وب آن. طراحی، توسعه، سئو و سیستم های پرامپت هوش مصنوعی.",
  },
  {
    name: "GoldenEstate.am",
    url: "https://goldenestate.am",
    text: "پلتفرم ملکی چند زبانه ارمنستان (بیش از ۱۰۰۰ آگهی فروش و ۹۰۰ آگهی اجاره)؛ طراحی، سئو، محتوا و اتوماسیون هوش مصنوعی و واتساپ. رتبه یک ارگانیک گوگل برای جستجو های فارسی «اجاره خانه در ارمنستان»، «اجاره آپارتمان در ارمنستان» و «اجاره آپارتمان در ایروان» (در جستجوی ایروان رتبه یک و دو) و منبع AI Overview گوگل برای جستجو های اجاره و خرید، بررسی شده در ۲۰۲۶-۱۲-۱۲.",
  },
  {
    name: "Govazdner.am",
    url: "https://govazdner.am",
    text: "بازار آگهی آنلاین برای ارمنی های سراسر جهان؛ طراحی، سئو و سیستم های پرامپت.",
  },
  {
    name: "Iranian.am",
    url: "https://iranian.am",
    text: "پرتال تازه فارسی زبان و آگهی های ایرانیان ارمنستان؛ طراحی، سئو و محتوا.",
  },
  {
    name: "Baharestangro.ir",
    url: "https://baharestangro.ir",
    text: "سایت شرکتی تجهیزات آزمایشگاهی و پزشکی سنندج؛ طراحی و سئو. صفحه اول گوگل برای کلمه کلیدی شغلش «خرید لوازم آزمایشگاهی سنندج» و اولین نام در میان تامین کنندگان سنندج در AI Overview گوگل برای «لوازم آزمایشگاهی در سنندج»، بررسی شده در ۲۰۲۶-۱۲-۱۲.",
  },
  {
    name: "AI Freelance Kit",
    url: "https://aifreelancekit.com",
    text: "بنیان گذار و ویراستار؛ ۱۹ راهنما که در کار واقعی آزمایش شده اند، Workbench پرامپت و ماشین حساب نرخ، ساخته و نوشته شده از ابتدا تا انتها.",
  },
];

export function AuthorPage({ lang, onNavigate }: AuthorPageProps) {
  const fa = lang === "fa";
  const portfolio = fa ? FA_PORTFOLIO : EN_PORTFOLIO;

  return (
    <article dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="py-12 lg:py-16">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5B53] hover:text-[#143625] transition-colors cursor-pointer"
          >
            {fa ? (
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {fa ? "بازگشت به صفحه اصلی" : "Back to overview"}
          </button>
          <a
            href={fa ? "/author/zhiwar-darogar/" : "/fa/author/zhiwar-darogar/"}
            hrefLang={fa ? "en" : "fa"}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(fa ? "/author/zhiwar-darogar/" : "/fa/author/zhiwar-darogar/");
            }}
            className="text-xs font-semibold text-[#143625] underline underline-offset-4 hover:text-[#2E6645]"
          >
            {fa ? "English version" : "نسخه فارسی"}
          </a>
        </div>

        <header className="pb-8 border-b border-[#E3E0D7]">
          <p className="text-xs font-semibold text-[#2E6645] mb-2">
            {fa ? "ژیوار دروگر" : "Zhiwar Darogar"}
          </p>
          <p className="text-sm font-medium text-[#4E5B53] mb-4">
            {fa
              ? "توسعه دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی، بنیان گذار و ویراستار AI Freelance Kit"
              : "Lead Web Developer, SEO & AI Automation & Prompt Specialist, Founder & Editor, AI Freelance Kit"}
          </p>
          <p className="text-sm text-[#4E5B53] mb-4">
            {fa ? "مستقر در صوفیه، بلغارستان." : "Based in Sofia, Bulgaria."}
          </p>
          <h1
            className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-[#151D18] leading-[1.15]"
            style={{ textWrap: "balance" }}
          >
            {fa
              ? "سه جستجوی فارسی. سه رتبه یک. یک نفر پشت طراحی، سئو و پرامپت ها."
              : "Three Persian searches. Three #1 rankings. One person behind the design, the SEO and the prompts."}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4E5B53] leading-relaxed">
            {fa
              ? "ژیوار دروگر توسعه دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی پشت پلتفرم هایی است که برای جستجو های اصلی فارسی شان رتبه یک گوگل را دارند. GoldenEstate.am نتیجه اول اجاره خانه و آپارتمان در ارمنستان و ایروان است و در AI Overview گوگل منبع است. از صوفیه بلغارستان پلتفرم های چند زبانه بازار ارمنستان را از اول تا آخر خودش می سازد و اداره می کند و AI Freelance Kit را برای انتشار سیستم های پرامپتی که روی کار واقعی مشتری تست می کند بنیان گذاشته است. هیچ ادعایی بدون مدرک نیست: هر رتبه ای اینجا عبارت و تاریخش را دارد."
              : "Zhiwar Darogar is the lead web developer, SEO and AI automation & prompt specialist behind platforms that rank #1 on Google for their core Persian searches — GoldenEstate.am holds the top result for renting a home or apartment in Armenia and Yerevan, and is cited in Google's AI Overview. Based in Sofia, Bulgaria, he builds and runs multilingual platforms for the Armenian market end to end, and founded AI Freelance Kit to publish the prompt systems he tests on real client work. No claims without evidence: every ranking here names its query and date."}
          </p>
        </header>

        <div className="mt-10 space-y-5 text-base text-[#36423B] leading-[1.75]">
          {fa ? (
            <>
              <p>
                من ژیوار دروگر هستم، توسعه دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش
                مصنوعی، مستقر در صوفیه بلغارستان.
              </p>
              <p>
                کار روزانه ام ساخت و اداره پلتفرم های وب چند زبانه برای بازار ارمنستان است: املاک، آگهی و پرتال های اجتماعی به ارمنی، انگلیسی، روسی و فارسی. همه کار را خودم انجام می دهم: طراحی، توسعه، سئوی فنی و محتوایی و سیستم های
                پرامپت هوش مصنوعی پشت محتوا و اتوماسیون مشتری.
              </p>
              <p>
                AI Freelance Kit نشریه و نمونه کار خودم است. هر چه اینجا است، راهنما ها و
                Workbench پرامپت و ماشین حساب نرخ را خودم می سازم و روی کار واقعی مشتری
                تست می کنم، بعد منتشر می کنم. بخش های بی زرق و برق فریلنسری اصل کار است:
                شروع پروپوزال، قیمت ثابت، گفت وگوی محدوده کار، پیگیری و فاکتور پرداخت نشده.
              </p>
            </>
          ) : (
            <>
              <p>
                I&apos;m Zhiwar Darogar, a lead web developer, SEO and AI automation &amp; prompt
                specialist based in Sofia, Bulgaria.
              </p>
              <p>
                My day work is building and running multilingual web platforms for the Armenian
                market — real estate, classifieds and community portals in Armenian, English,
                Russian and Persian. I handle the work end to end: design, development, technical
                and content SEO, and the AI prompt systems behind content and customer automation.
              </p>
              <p>
                AI Freelance Kit is my own publication and portfolio. Everything here — the
                guides, the Prompt Workbench, the rate calculator — is built and tested by me, on
                real client jobs, before it is published. The unglamorous parts of freelancing
                are the point: proposal openers, fixed-fee pricing, scope conversations,
                follow-ups and unpaid invoices.
              </p>
            </>
          )}
        </div>

        <section className="mt-12">
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] mb-6">
            {fa ? "پورتفولیو" : "Portfolio"}
          </h2>
          <ul className="space-y-4">
            {portfolio.map((entry) => (
              <li
                key={entry.name}
                className="bg-[#FFFFFF] border border-[#E3E0D7] rounded-lg px-5 py-4"
              >
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#143625] underline underline-offset-4 hover:text-[#2E6645]"
                  dir="ltr"
                >
                  {entry.name}
                </a>
                <p className="mt-1.5 text-sm sm:text-base text-[#36423B] leading-relaxed">
                  {entry.text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {fa && (
          <section className="mt-12">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#151D18] mb-4">
              ژیوار دروگر کیست؟
            </h2>
            <p className="text-base text-[#36423B] leading-[1.75]">
              ژیوار دروگر توسعه دهنده ارشد وب و متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی است و در صوفیه بلغارستان مستقر است. او سایت های چند زبانه بازار ارمنستان و پروژه های کشاورزی بهارستان را اداره می کند و بنیان گذار و ویراستار AI Freelance Kit است.
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
