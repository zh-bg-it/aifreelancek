import { FAQ_ITEMS, GUIDES } from '../data/kitContent';
import { GUIDE_ARTICLES } from '../data/guideArticles';
import { GLOSSARY_TERMS } from '../data/pagesContent';
import { getPageTitle, normalizePath, type AppRoute } from './router';

export const SITE_ORIGIN = 'https://aifreelancekit.com';
export const SITE_NAME = 'AI Freelance Kit';
export const AUTHOR_NAME = 'Zhiwar Darogar';
export const DEFAULT_OG_IMAGE_PATH = '/images/og.jpg';
export const ABOUT_OG_IMAGE_PATH = '/src/assets/images/editorial_notebook_detail_1795166902511.jpg';
export const LAST_MOD_DATE = '2026-12-15';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Record<string, unknown>;
  lang: 'en' | 'fa';
  alternates: Array<{ hreflang: string; href: string }>;
}

const MONEY_PAGE_SLUGS = new Set([
  '/ai-prompts-for-unpaid-invoices/',
  '/ai-prompts-for-freelance-proposal-writing/',
  '/ai-prompts-for-freelance-pricing/',
  '/ai-prompts-for-contract-scope/',
]);

export const ALL_STATIC_ROUTES: string[] = [
  '/',
  ...GUIDES.map((g) => normalizePath(g.slug)),
  '/ai-glossary/',
  '/about/',
  '/author/zhiwar-darogar/',
  '/fa/author/zhiwar-darogar/',
  '/portfolio/',
  '/privacy-policy/',
  '/terms/',
  '/disclosure/',
  '/toronto-persian-immigration-ai-visibility/',
  '/fa/toronto-persian-immigration-ai-visibility/',
  '/how-persian-speaking-clients-find-toronto-immigration-lawyers/',
  '/fa/how-persian-speaking-clients-find-toronto-immigration-lawyers/',
  '/best-immigration-lawyer-toronto-persian-clients/',
  '/fa/best-immigration-lawyer-toronto-persian-clients/',
];

function trimDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:\-—]+$/, '')}.`;
}

export function getCanonicalPathForRoute(route: AppRoute): string {
  switch (route.type) {
    case 'home':
      return '/';
    case 'guide':
      return normalizePath(route.guide.slug);
    case 'glossary':
      return '/ai-glossary/';
    case 'about':
      return '/about/';
    case 'author':
      return route.lang === 'fa' ? '/fa/author/zhiwar-darogar/' : '/author/zhiwar-darogar/';
    case 'portfolio':
      return '/portfolio/';
    case 'toronto-visibility':
      return route.lang === 'fa'
        ? '/fa/toronto-persian-immigration-ai-visibility/'
        : '/toronto-persian-immigration-ai-visibility/';
    case 'toronto-visibility-article':
      return route.lang === 'fa'
        ? '/fa/how-persian-speaking-clients-find-toronto-immigration-lawyers/'
        : '/how-persian-speaking-clients-find-toronto-immigration-lawyers/';
    case 'best-lawyer-article':
      return route.lang === 'fa'
        ? '/fa/best-immigration-lawyer-toronto-persian-clients/'
        : '/best-immigration-lawyer-toronto-persian-clients/';
    case 'legal': {
      const map = {
        privacy: '/privacy-policy/',
        terms: '/terms/',
        disclosure: '/disclosure/',
      };
      return map[route.page];
    }
  }
}

export function getRouteSeo(route: AppRoute, origin = SITE_ORIGIN): RouteSeoMeta {
  const meta = getRouteSeoInner(route, origin);
  const cleanOrigin = origin.replace(/\/$/, '');
  const pairs: Record<string, [string, string]> = {
    author: ['/author/zhiwar-darogar/', '/fa/author/zhiwar-darogar/'],
    'toronto-visibility': [
      '/toronto-persian-immigration-ai-visibility/',
      '/fa/toronto-persian-immigration-ai-visibility/',
    ],
    'toronto-visibility-article': [
      '/how-persian-speaking-clients-find-toronto-immigration-lawyers/',
      '/fa/how-persian-speaking-clients-find-toronto-immigration-lawyers/',
    ],
    'best-lawyer-article': [
      '/best-immigration-lawyer-toronto-persian-clients/',
      '/fa/best-immigration-lawyer-toronto-persian-clients/',
    ],
  };
  const pair = pairs[route.type];
  return {
    ...meta,
    lang: 'lang' in route ? route.lang : 'en',
    alternates: pair
      ? [
          { hreflang: 'en', href: `${cleanOrigin}${pair[0]}` },
          { hreflang: 'fa', href: `${cleanOrigin}${pair[1]}` },
          { hreflang: 'x-default', href: `${cleanOrigin}${pair[0]}` },
        ]
      : [],
  };
}

function getRouteSeoInner(
  route: AppRoute,
  origin = SITE_ORIGIN
): Omit<RouteSeoMeta, 'lang' | 'alternates'> {
  const cleanOrigin = origin.replace(/\/$/, '');
  const path = getCanonicalPathForRoute(route);
  const canonicalUrl = `${cleanOrigin}${path}`;
  const title = getPageTitle(route);
  const defaultImage = `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;

  if (route.type === 'home') {
    const description =
      'Copy-paste AI prompts for freelance proposals, fixed-fee pricing, follow-ups, and unpaid invoices. Tested on real client jobs. Free to copy, no account needed.';

    return {
      path,
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      ogImage: defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${cleanOrigin}/#website`,
            url: `${cleanOrigin}/`,
            name: SITE_NAME,
            description,
            inLanguage: 'en-US',
          },
          {
            '@type': 'Organization',
            '@id': `${cleanOrigin}/#organization`,
            name: SITE_NAME,
            url: `${cleanOrigin}/`,
            founder: {
              '@type': 'Person',
              name: AUTHOR_NAME,
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
        ],
      },
    };
  }

  if (route.type === 'guide') {
    const { guide } = route;
    const detail = GUIDE_ARTICLES[guide.id];
    const description = trimDescription(guide.summary);

    const graph: Array<Record<string, unknown>> = [
      {
        '@type': 'Article',
        headline: guide.title,
        description,
        image: defaultImage,
        author: {
          '@type': 'Person',
          name: AUTHOR_NAME,
          url: `${cleanOrigin}/author/zhiwar-darogar/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${cleanOrigin}/`,
        },
        dateModified: LAST_MOD_DATE,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        articleSection: guide.category,
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${cleanOrigin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: guide.category,
            item: `${cleanOrigin}/#guides`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.title,
            item: canonicalUrl,
          },
        ],
      },
    ];

    if (detail?.faqs && detail.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: detail.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return {
      path,
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      ogImage: defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': graph,
      },
    };
  }

  if (route.type === 'glossary') {
    const description =
      'Plain-English AI glossary for solo freelancers: twelve practical terms like negative constraint, hallucination, and scope creep with client-work examples.';
    return {
      path,
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      ogImage: defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'DefinedTermSet',
            name: 'AI Glossary for Freelancers',
            description,
            url: canonicalUrl,
            hasDefinedTerm: GLOSSARY_TERMS.map((item) => ({
              '@type': 'DefinedTerm',
              name: item.term,
              description: item.plainDefinition,
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${cleanOrigin}/` },
              { '@type': 'ListItem', position: 2, name: 'AI Glossary', item: canonicalUrl },
            ],
          },
        ],
      },
    };
  }

  if (route.type === 'about') {
    const description =
      'How Zhiwar Darogar tests every prompt, script, and AI tool on AI Freelance Kit using real freelance client jobs—with zero sponsored placements.';
    return {
      path,
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      ogImage: `${cleanOrigin}${ABOUT_OG_IMAGE_PATH}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            name: 'About AI Freelance Kit',
            description,
            url: canonicalUrl,
          },
          {
            '@type': 'Person',
            name: AUTHOR_NAME,
            url: canonicalUrl,
            jobTitle: 'Independent Freelance Writer & Editorial Tester',
            worksFor: {
              '@type': 'Organization',
              name: SITE_NAME,
            },
          },
        ],
      },
    };
  }

  if (route.type === 'author') {
    const fa = route.lang === 'fa';
    const description = fa
      ? 'ژیوار دروگر، توسعه دهنده ارشد وب، متخصص سئو و اتوماسیون و پرامپت هوش مصنوعی؛ سه جستجوی فارسی، سه رتبه یک گوگل برای GoldenEstate.am، بررسی شده در ۲۰۲۶-۱۲-۱۲.'
      : 'Zhiwar Darogar, lead web developer, SEO and AI automation & prompt specialist. Three Persian searches, three #1 Google rankings for GoldenEstate.am, checked 2026-12-12.';
    return {
      path,
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      ogImage: defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            name: title,
            description,
            url: canonicalUrl,
            inLanguage: fa ? 'fa' : 'en',
            mainEntity: { '@id': `${cleanOrigin}/author/zhiwar-darogar/#person` },
          },
          {
            '@type': 'Person',
            '@id': `${cleanOrigin}/author/zhiwar-darogar/#person`,
            name: AUTHOR_NAME,
            alternateName: 'ژیوار دروگر',
            url: `${cleanOrigin}/author/zhiwar-darogar/`,
            jobTitle:
              'Lead Web Developer, SEO & AI Automation & Prompt Specialist',
            description,
            homeLocation: { '@type': 'Place', name: 'Sofia, Bulgaria' },
            worksFor: { '@type': 'Organization', name: SITE_NAME, url: `${cleanOrigin}/` },
            sameAs: [
              'https://www.linkedin.com/in/zhiwar-darogar-377369aa',
              'https://www.connectively.us/p/zhiwar-darogar',
              'https://about.me/zhiwar',
              'https://medium.com/@zhivard1994',
              'https://zhiwardarogar.substack.com/',
              'https://hashnode.com/@zhiwardarogar',
              'https://www.quora.com/profile/Zhiwar-Derawgar',
              'https://dev.to/zhiwar_darogar_f972cbef4b',
              'https://www.youtube.com/@getfreelancekit',
              'https://virgool.io/@zhiwardarogar',
              'https://github.com/zh-bg-it',
              'https://x.com/ZhiwarDarogar',
              'https://www.reddit.com/user/Zhiwardarogar/',
              'https://www.indiehackers.com/zhiwardarogar',
              'https://gravatar.com/zhiwardarogar',
              'https://www.crunchbase.com/person/zhiwar-darogar',
              'https://www.producthunt.com/@zhiwardarogar',
              'https://muckrack.com/zhiwar-darogar',
              'https://www.f6s.com/zhiwar-darogar',
            ],
          },
        ],
      },
    };
  }

  if (route.type === 'portfolio') {
    const description = 'Portfolio of Zhiwar Darogar: live websites, dated Persian ranking evidence, SEO work, AI automation and the tools used on real projects.';
    return {
      path, title, description, canonicalUrl, ogType: 'website', ogImage: defaultImage,
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        { '@type': 'ProfilePage', name: title, description, url: canonicalUrl, inLanguage: 'en', mainEntity: { '@id': `${cleanOrigin}/author/zhiwar-darogar/#person` } },
        { '@type': 'Person', '@id': `${cleanOrigin}/author/zhiwar-darogar/#person`, name: AUTHOR_NAME, alternateName: 'ژیوار دروگر', url: `${cleanOrigin}/author/zhiwar-darogar/`, jobTitle: 'Lead Web Developer, SEO & AI Automation & Prompt Specialist' },
        { '@type': 'ItemList', name: 'Websites built and run by Zhiwar Darogar', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'GoldenEstate.am', url: 'https://goldenestate.am' },
          { '@type': 'ListItem', position: 2, name: 'GoldenSite.am', url: 'https://www.goldensite.am' },
          { '@type': 'ListItem', position: 3, name: 'Govazdner.am', url: 'https://govazdner.am' },
          { '@type': 'ListItem', position: 4, name: 'Iranian.am', url: 'https://iranian.am' },
          { '@type': 'ListItem', position: 5, name: 'Baharestangro.ir', url: 'https://baharestangro.ir' },
          { '@type': 'ListItem', position: 6, name: 'AI Freelance Kit', url: `${cleanOrigin}/` },
        ] },
      ] },
    };
  }

  if (route.type === 'toronto-visibility') {
    const fa = route.lang === 'fa';
    const description = trimDescription(fa
      ? 'برای وکیل و مشاور مهاجرت تورنتو: ۲۰ سؤال واقعی مشتری را به فارسی و انگلیسی امتحان می کنم و پنج ایراد مهم سایت را در ۷ روز درست می کنم. ۱۹۹ دلار برای پنج دفتر اول.'
      : '7-day Persian-English AI visibility sprint for Toronto immigration lawyers and RCICs: 20 buyer prompts, dated evidence, 5 shipped fixes. $199 founding.');
    return {
      path, title, description, canonicalUrl, ogType: 'website', ogImage: defaultImage,
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        { '@type': 'Service', name: fa ? 'بررسی و اصلاح هفت روزه سایت دفتر مهاجرت تورنتو' : 'Persian-English AI Visibility Sprint', description, url: canonicalUrl, inLanguage: fa ? 'fa' : 'en',
          provider: { '@type': 'Person', name: fa ? 'ژیوار دروگر' : AUTHOR_NAME, alternateName: fa ? AUTHOR_NAME : 'ژیوار دروگر', url: `${cleanOrigin}${fa ? '/fa/author/zhiwar-darogar/' : '/author/zhiwar-darogar/'}` },
          areaServed: { '@type': 'Place', name: fa ? 'تورنتو و GTA، کانادا' : 'Toronto/GTA, Canada' },
          audience: { '@type': 'Audience', audienceType: fa ? 'وکیل های مهاجرت و مشاوران RCIC' : 'Immigration lawyers and RCIC consultants' },
          offers: { '@type': 'Offer', price: '199', priceCurrency: 'USD', availability: 'https://schema.org/LimitedAvailability', url: canonicalUrl } },
        { '@type': 'FAQPage', inLanguage: fa ? 'fa' : 'en', mainEntity: fa ? [
          { '@type': 'Question', name: 'قول می دهید در گوگل اول شویم یا هوش مصنوعی اسم ما را بیاورد؟', acceptedAnswer: { '@type': 'Answer', text: 'نه. قول من این است که کار های مشخص شده در هفت روز انجام شود؛ اگر نشد، بقیه پول را نمی پردازید.' } },
          { '@type': 'Question', name: 'قیمت چقدر است؟', acceptedAnswer: { '@type': 'Answer', text: 'برای پنج دفتر اول ۱۹۹ دلار است و بعد از آن ۳۴۹ دلار. نصف مبلغ را اول می پردازید.' } },
        ] : [
          { '@type': 'Question', name: 'Do you guarantee rankings or AI recommendations?', acceptedAnswer: { '@type': 'Answer', text: 'No. The guarantee is that the listed fixes are shipped within seven days after access and deposit, or the balance is waived.' } },
          { '@type': 'Question', name: 'What is the price?', acceptedAnswer: { '@type': 'Answer', text: '$199 founding price for a maximum of five practices, then $349. A 50% deposit reserves a spot.' } },
        ] },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: fa ? 'خانه' : 'Home', item: `${cleanOrigin}/` },
          { '@type': 'ListItem', position: 2, name: fa ? 'دیده شدن در جستجوهای فارسی تورنتو' : 'Toronto Persian AI Visibility Sprint', item: canonicalUrl },
        ] },
      ] },
    };
  }

  if (route.type === 'toronto-visibility-article') {
    const fa = route.lang === 'fa';
    const description = trimDescription(fa
      ? 'کسی که در گوگل می نویسد مهاجرت به کانادا یا پناهندگی در کانادا، وکیلش را چطور پیدا می کند؟ شش ایراد رایج در سایت دفتر های مهاجرت تورنتو.'
      : 'How Persian-speaking clients find Toronto immigration lawyers and RCICs in Google and AI answers, and the six defects that keep Farsi-speaking practices invisible.');
    return {
      path, title, description, canonicalUrl, ogType: 'article', ogImage: defaultImage,
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        { '@type': 'Article', headline: fa ? 'کسی که می نویسد مهاجرت به کانادا، وکیلش را چطور پیدا می کند؟' : 'How Persian-speaking clients find Toronto immigration lawyers in Google and AI answers', description, image: defaultImage,
          author: { '@type': 'Person', name: fa ? 'ژیوار دروگر' : AUTHOR_NAME, alternateName: fa ? AUTHOR_NAME : 'ژیوار دروگر', url: `${cleanOrigin}${fa ? '/fa/author/zhiwar-darogar/' : '/author/zhiwar-darogar/'}` },
          publisher: { '@type': 'Organization', name: SITE_NAME, url: `${cleanOrigin}/` },
          datePublished: '2026-12-14', dateModified: '2026-12-18',
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }, inLanguage: fa ? 'fa' : 'en-US' },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: fa ? 'خانه' : 'Home', item: `${cleanOrigin}/` },
          { '@type': 'ListItem', position: 2, name: fa ? 'دیده شدن در جستجوهای فارسی تورنتو' : 'Toronto Persian AI Visibility Sprint', item: `${cleanOrigin}${fa ? '/fa/toronto-persian-immigration-ai-visibility/' : '/toronto-persian-immigration-ai-visibility/'}` },
          { '@type': 'ListItem', position: 3, name: fa ? 'مشتری وکیلش را چطور پیدا می کند؟' : 'How Persian Clients Find a Toronto Lawyer', item: canonicalUrl },
        ] },
      ] },
    };
  }

  if (route.type === 'best-lawyer-article') {
    const fa = route.lang === 'fa';
    const description = trimDescription(fa
      ? 'بهترین وکیل مهاجرت در تورنتو؛ مشتری فارسی زبان چه جستجو می کند؟ هزینه مشاوره، ریجکتی ویزا، پناهندگی و تفاوت وکیل و RCIC، با داده گوگل ترندز.'
      : 'What Persian-speaking clients search for a Toronto immigration lawyer: consultation cost, Farsi-speaking RCICs, visa refusals and refugee rules. Dated Trends data.');
    const faqs = fa ? [
      ['هزینه مشاوره مهاجرت در تورنتو چقدر است؟', 'در صفحه های فارسی تورنتو که ۱۵ دسامبر ۲۰۲۶ بررسی کردم، هزینه مشاوره حدود ۱۰۰ تا ۱۵۰ دلار کانادا بود.'],
      ['مشاور RCIC همان وکیل است؟', 'نه. RCIC زیر نظر CICC کار می کند و وکیل پروانه اش را از کانون وکلای استان می گیرد.'],
      ['قول رتبه اول می دهید؟', 'نه. قول من انجام کار های مشخص شده در هفت روز است.'],
    ] : [
      ['How much does a Toronto immigration consultation cost?', 'Public Toronto Farsi-speaking pages checked 2026-12-15 listed consultations around CAD 100 to 150.'],
      ['Is an RCIC a lawyer?', 'No. An RCIC is regulated by the CICC; a lawyer by a provincial law society.'],
      ['Do you guarantee rankings?', 'No. The guarantee is that the listed fixes ship in seven days after access.'],
    ];
    return {
      path, title, description, canonicalUrl, ogType: 'article', ogImage: `${cleanOrigin}/images/toronto-best-lawyer-search-cover.svg`,
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        { '@type': 'Article', headline: fa ? 'به ترین وکیل مهاجرت در تورنتو؛ مشتری فارسی زبان واقعاً چه چیزی جستجو می کند؟' : 'Best immigration lawyer in Toronto: what Persian-speaking clients actually search', description, image: `${cleanOrigin}/images/toronto-best-lawyer-search-cover.svg`,
          author: { '@type': 'Person', name: fa ? 'ژیوار دروگر' : AUTHOR_NAME, alternateName: fa ? AUTHOR_NAME : 'ژیوار دروگر', url: `${cleanOrigin}${fa ? '/fa/author/zhiwar-darogar/' : '/author/zhiwar-darogar/'}` },
          publisher: { '@type': 'Organization', name: SITE_NAME, url: `${cleanOrigin}/` },
          datePublished: '2026-12-15', dateModified: '2026-12-18',
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }, inLanguage: fa ? 'fa' : 'en-US' },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: fa ? 'خانه' : 'Home', item: `${cleanOrigin}/` },
          { '@type': 'ListItem', position: 2, name: fa ? 'دیده شدن در جستجوهای فارسی تورنتو' : 'Toronto Persian AI Visibility Sprint', item: `${cleanOrigin}${fa ? '/fa/toronto-persian-immigration-ai-visibility/' : '/toronto-persian-immigration-ai-visibility/'}` },
          { '@type': 'ListItem', position: 3, name: fa ? 'بهترین وکیل مهاجرت در تورنتو' : 'Best Immigration Lawyer in Toronto', item: canonicalUrl },
        ] },
        { '@type': 'FAQPage', inLanguage: fa ? 'fa' : 'en', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
      ] },
    };
  }

  if (route.type === 'legal') {
    const legalDescriptions = {
    privacy:
      'Privacy policy for AI Freelance Kit: zero accounts, zero tracking cookies, and client-side calculators that keep your numbers in your browser.',
    terms:
      'Terms of use for AI Freelance Kit: free copy-paste use of every prompt, script, and calculator on client projects.',
    disclosure:
      'Affiliate disclosure for AI Freelance Kit: how independent tool reviews stay free of sponsored rankings or pay-to-play placements.',
  };

  const description = legalDescriptions[route.page];
  return {
    path,
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    ogImage: defaultImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: 'en-US',
    },
  };
  }
  throw new Error('Unknown route');
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildHeadTags(seo: RouteSeoMeta): string {
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeImage = escapeHtmlAttr(seo.ogImage);
  const safeSiteName = escapeHtmlAttr(SITE_NAME);
  const safeJsonLd = escapeJsonLd(seo.jsonLd);

  return [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<link rel="canonical" href="${safeCanonical}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:locale" content="${seo.lang === 'fa' ? 'fa_IR' : 'en_US'}" />`,
    ...seo.alternates.map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`
    ),
    `<meta property="og:site_name" content="${safeSiteName}" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${safeCanonical}" />`,
    `<meta property="og:image" content="${safeImage}" />`,
    ...(safeImage.endsWith('/images/og.jpg')
      ? [
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
        ]
      : []),
    `<meta property="og:image:alt" content="${safeSiteName}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    `<meta name="twitter:image" content="${safeImage}" />`,
    `<script id="route-jsonld" type="application/ld+json">${safeJsonLd}</script>`,
  ].join('\n    ');
}

export function injectRouteHead(templateHtml: string, seo: RouteSeoMeta, appHtml: string): string {
  const headBlock = buildHeadTags(seo);
  const withHead = templateHtml.replace(
    /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
    `<!--SEO_HEAD_START-->\n    ${headBlock}\n    <!--SEO_HEAD_END-->`
  );

  const withLang = withHead.replace(
    /<html lang="[^"]*"( dir="[^"]*")?>/,
    `<html lang="${seo.lang}" dir="${seo.lang === 'fa' ? 'rtl' : 'ltr'}">`
  );

  const withBody = withLang.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${appHtml}</div>`
  );

  // Strip em dashes from generated HTML so prerendered pages read
  // like human-edited copy rather than model output.
  return withBody
    .replace(/\n[ \t]*\u2014[ \t]*/g, '\n')
    .replace(/[ \t]*\u2014[ \t]*/g, ', ');
}

export function buildSitemapXml(origin = SITE_ORIGIN): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const urls = ALL_STATIC_ROUTES.map((routePath) => {
    const loc = `${cleanOrigin}${routePath}`;
    let priority = '0.8';
    let changefreq = 'monthly';

    if (routePath === '/') {
      priority = '1.0';
      changefreq = 'weekly';
    } else if (MONEY_PAGE_SLUGS.has(routePath)) {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (routePath === '/toronto-persian-immigration-ai-visibility/' || routePath === '/fa/toronto-persian-immigration-ai-visibility/') {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (routePath === '/author/zhiwar-darogar/') {
      priority = '0.8';
    } else if (routePath === '/fa/author/zhiwar-darogar/') {
      priority = '0.7';
    } else if (routePath === '/about/') {
      priority = '0.5';
    } else if (
      routePath === '/privacy-policy/' ||
      routePath === '/terms/' ||
      routePath === '/disclosure/'
    ) {
      priority = '0.3';
      changefreq = 'yearly';
    }

    return [
      '  <url>',
      `    <loc>${escapeHtmlAttr(loc)}</loc>`,
      `    <lastmod>${LAST_MOD_DATE}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(origin = SITE_ORIGIN): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${cleanOrigin}/sitemap.xml`, ''].join('\n');
}
