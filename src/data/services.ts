export type CategoryIcon = 'code' | 'palette' | 'trending' | 'writing' | 'video' | 'briefcase'

export type Subcategory = {
  slug: string
  name: string
  description: string
}

export type ServiceCategory = {
  slug: string
  name: string
  tagline: string
  description: string
  icon: CategoryIcon
  subcategories: Subcategory[]
}

export type Service = {
  slug: string
  name: string
  category: string
  subcategory: string
  summary: string
  description: string[]
  deliverables: string[]
  idealFor: string[]
  process: string[]
  timeline: string
  keywords: string[]
  featured?: boolean
}

export const categories: ServiceCategory[] = [
  {
    slug: 'web-development',
    name: 'Web & Development',
    tagline: 'Websites and tools built to last.',
    description:
      'Fast, accessible websites, storefronts and web applications — designed around real content and built to be maintained without drama.',
    icon: 'code',
    subcategories: [
      { slug: 'websites', name: 'Websites', description: 'Marketing sites, stores and campaign pages.' },
      { slug: 'applications', name: 'Web applications', description: 'Portals, dashboards and custom tools.' },
      { slug: 'care', name: 'Care & optimisation', description: 'Maintenance, audits and ongoing improvements.' },
    ],
  },
  {
    slug: 'design-branding',
    name: 'Design & Branding',
    tagline: 'A visual system with a point of view.',
    description:
      'Identity, interface and campaign design that gives your business a coherent look, a clear voice and materials your team can actually use.',
    icon: 'palette',
    subcategories: [
      { slug: 'identity', name: 'Brand identity', description: 'Logos, systems and practical guidelines.' },
      { slug: 'product', name: 'Product design', description: 'Interfaces, flows and prototypes.' },
      { slug: 'marketing-design', name: 'Marketing design', description: 'Social kits, decks and print.' },
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    tagline: 'Attention, earned and measured.',
    description:
      'Search, social and lifecycle marketing grounded in clear measurement — so you can see what is working and decide what to do next.',
    icon: 'trending',
    subcategories: [
      { slug: 'search', name: 'Search', description: 'Organic and local search visibility.' },
      { slug: 'social', name: 'Social', description: 'Content rhythm and channel management.' },
      { slug: 'campaigns', name: 'Campaigns', description: 'Paid media and email journeys.' },
      { slug: 'measurement', name: 'Measurement', description: 'Analytics, tracking and reporting.' },
    ],
  },
  {
    slug: 'content-writing',
    name: 'Content & Writing',
    tagline: 'Words that do a job.',
    description:
      'Clear, useful writing for websites, inboxes, catalogues and scripts — edited for the way people read, scan and listen.',
    icon: 'writing',
    subcategories: [
      { slug: 'web-content', name: 'Web content', description: 'Website pages, messaging and microcopy.' },
      { slug: 'editorial', name: 'Editorial', description: 'Articles, newsletters and scripts.' },
      { slug: 'commerce', name: 'Commerce content', description: 'Product copy and catalogue systems.' },
    ],
  },
  {
    slug: 'video-audio',
    name: 'Video & Audio',
    tagline: 'Craft that holds attention.',
    description:
      'Editing, motion and sound for brands that want polished content without the shouting — from long-form films to vertical social cuts.',
    icon: 'video',
    subcategories: [
      { slug: 'video-production', name: 'Video', description: 'Edits, brand films and short-form content.' },
      { slug: 'motion', name: 'Motion', description: 'Animation, explainers and titles.' },
      { slug: 'audio', name: 'Audio', description: 'Podcast editing and sound.' },
    ],
  },
  {
    slug: 'business-support',
    name: 'Business Support',
    tagline: 'The quiet work that keeps things moving.',
    description:
      'Operational support for small teams: research, data, CRM workflows and customer support systems that reduce manual effort.',
    icon: 'briefcase',
    subcategories: [
      { slug: 'operations', name: 'Operations', description: 'Assistant support and workflow setup.' },
      { slug: 'research', name: 'Research & data', description: 'Research, data entry and clean-up.' },
      { slug: 'experience', name: 'Customer experience', description: 'Support playbooks and localisation.' },
    ],
  },
]

export const services: Service[] = [
  // Web & Development
  {
    slug: 'business-websites',
    name: 'Business Website Design & Build',
    category: 'web-development',
    subcategory: 'websites',
    summary:
      'A considered multi-page website that explains what you do, earns trust and makes the next step obvious.',
    description: [
      'Your website is often the first real conversation a customer has with your business. We design and build sites that are clear before they are clever: a strong structure, confident typography, honest copy and a straightforward path to enquiry.',
      'Every build is responsive, accessible and fast by default. You get a site you can update without calling a developer, plus a handover that explains how everything works.',
    ],
    deliverables: [
      'Discovery call and sitemap',
      'Wireframes and responsive page designs',
      'Build in React or a CMS your team can edit',
      'On-page SEO, metadata and analytics',
      'Launch checklist and handover session',
    ],
    idealFor: [
      'Small and growing businesses that need a credible online home',
      'Teams replacing an outdated or hard-to-edit website',
      'Founders preparing for a launch, campaign or funding round',
    ],
    process: [
      'We start with a short discovery call and agree the pages, audience and one clear goal.',
      'You review the structure and wireframes before any visual design begins.',
      'We design and build in focused rounds, sharing progress as we go.',
      'We test across devices, connect analytics and hand over with a walkthrough.',
    ],
    timeline: 'Typically 3–5 weeks',
    keywords: ['business website', 'company website', 'responsive website', 'website design', 'website development', 'corporate site'],
    featured: true,
  },
  {
    slug: 'ecommerce-stores',
    name: 'E-commerce Store Setup',
    category: 'web-development',
    subcategory: 'websites',
    summary: 'A clean, fast storefront that makes browsing and buying feel effortless.',
    description: [
      'We set up or refine an online store around the way people actually shop: clear categories, useful product pages, sensible shipping options and a checkout with as few surprises as possible.',
      'Whether you are launching a first collection or moving a catalogue to a new platform, we focus on structure, speed and the details that reduce abandoned baskets.',
    ],
    deliverables: [
      'Store and catalogue architecture',
      'Product page and collection templates',
      'Checkout, tax and shipping configuration guidance',
      'Payment and fulfilment provider setup support',
      'Launch testing and staff handover',
    ],
    idealFor: [
      'Independent brands launching an online store',
      'Retailers moving to Shopify, WooCommerce or a headless setup',
      'Catalogue businesses that need a clearer buying experience',
    ],
    process: [
      'We map your catalogue, customer journey and operational constraints.',
      'You approve the store structure and key templates.',
      'We configure, design and populate the store with your content.',
      'We test orders end to end and hand over training.',
    ],
    timeline: 'Typically 3–6 weeks',
    keywords: ['ecommerce', 'online store', 'shopify', 'woocommerce', 'store setup', 'product catalogue'],
  },
  {
    slug: 'landing-pages',
    name: 'Conversion-Focused Landing Pages',
    category: 'web-development',
    subcategory: 'websites',
    summary: 'Focused single-page experiences for launches, campaigns and paid traffic.',
    description: [
      'A landing page has one job. We strip away distractions and build a page that makes the offer, proof and next step unmistakable — on mobile first.',
      'Ideal for a new product, a seasonal campaign, a lead magnet or an event. Each page is built to load quickly and to give you useful conversion data from day one.',
    ],
    deliverables: [
      'Offer and message workshop',
      'Conversion-led page structure and copy direction',
      'Responsive design and build',
      'Form or booking integration',
      'Analytics and conversion tracking',
    ],
    idealFor: [
      'Campaigns that need a dedicated destination',
      'New products or services going to market',
      'Teams running paid traffic to a general website',
    ],
    process: [
      'We clarify the audience, offer and single conversion goal.',
      'We draft the page narrative and wireframe.',
      'Design, copy and build happen in one short, focused sprint.',
      'We test, connect tracking and hand over the page.',
    ],
    timeline: 'Typically 1–2 weeks',
    keywords: ['landing page', 'conversion page', 'campaign page', 'lead generation', 'launch page'],
  },
  {
    slug: 'web-applications',
    name: 'Web Apps & Customer Portals',
    category: 'web-development',
    subcategory: 'applications',
    summary: 'Custom tools and customer portals that remove manual work and make complex tasks feel simple.',
    description: [
      'Some problems do not fit a template. We design and build web applications around a specific workflow — an internal dashboard, a booking tool, a client portal or a lightweight SaaS product.',
      'We start with the smallest useful version, test it with real users and build from there. The result is software your team can actually adopt, with a codebase you own.',
    ],
    deliverables: [
      'Workflow mapping and product scope',
      'Interactive prototype and UI design',
      'Front-end build with a maintainable component system',
      'API and data integration',
      'Documentation and deployment support',
    ],
    idealFor: [
      'Teams relying on spreadsheets and manual handoffs',
      'Businesses that need a client-facing portal',
      'Founders validating a software idea',
    ],
    process: [
      'We map the current workflow and agree the smallest valuable release.',
      'A clickable prototype lets you test the experience before build.',
      'We build in short cycles with regular demos and feedback.',
      'We launch, monitor and plan the next iteration with you.',
    ],
    timeline: 'Typically 6–10 weeks',
    keywords: ['web app', 'dashboard', 'portal', 'custom software', 'saas', 'internal tool'],
  },
  {
    slug: 'website-care',
    name: 'Website Care & Improvement',
    category: 'web-development',
    subcategory: 'care',
    summary: 'Ongoing care, small improvements and independent audits for websites that need to stay healthy.',
    description: [
      'A website is never finished. We look after updates, performance, accessibility and small changes so your site keeps working as your business evolves.',
      'Choose a monthly care arrangement or a one-off audit with a prioritised action list. Either way, you get plain-English recommendations rather than a technical report that sits unread.',
    ],
    deliverables: [
      'Regular updates and health checks',
      'Performance and accessibility review',
      'Prioritised fixes and improvement roadmap',
      'Small content and design changes',
      'Monthly summary of work completed',
    ],
    idealFor: [
      'Businesses without an in-house developer',
      'Sites that feel slow, fragile or out of date',
      'Teams preparing for a campaign or funding review',
    ],
    process: [
      'We audit the site and agree what good looks like.',
      'You receive a prioritised list with effort and impact noted.',
      'We complete the agreed work in a predictable monthly rhythm.',
      'We report back in plain language and plan the next round.',
    ],
    timeline: 'Ongoing, or a 1–2 week audit',
    keywords: ['website maintenance', 'website care', 'site audit', 'accessibility audit', 'performance'],
  },

  // Design & Branding
  {
    slug: 'logo-brand-identity',
    name: 'Logo & Brand Identity',
    category: 'design-branding',
    subcategory: 'identity',
    summary: 'A distinctive, flexible identity that works everywhere from a favicon to a shopfront.',
    description: [
      'We build identities from the inside out: what the business stands for, who it serves and how it should feel. The result is more than a logo — it is a small visual system that stays coherent as the company grows.',
      'You receive original artwork, clear usage rules and practical files for print, web and social.',
    ],
    deliverables: [
      'Brand discovery and positioning notes',
      'Primary logo, marks and lock-ups',
      'Colour palette and typography system',
      'Brand usage guide',
      'Export pack for print, web and social',
    ],
    idealFor: [
      'New businesses that need a credible identity',
      'Established teams preparing to reposition',
      'Products launching into a crowded category',
    ],
    process: [
      'We run a focused discovery session and agree the brand idea.',
      'We explore two or three distinct visual directions.',
      'You choose a direction and we refine the full system.',
      'We prepare final files, guidelines and a handover session.',
    ],
    timeline: 'Typically 3–4 weeks',
    keywords: ['logo design', 'brand identity', 'branding', 'visual identity', 'rebrand'],
    featured: true,
  },
  {
    slug: 'brand-guidelines',
    name: 'Brand Guidelines & Design Systems',
    category: 'design-branding',
    subcategory: 'identity',
    summary: 'A practical brand system that keeps every deck, page and post recognisably yours.',
    description: [
      'As teams grow, consistency slips. We document the rules that matter — logo use, colour, type, layout, imagery and tone — in a guide people will actually use.',
      'For larger teams, we extend this into reusable design tokens and templates for the tools you already work in.',
    ],
    deliverables: [
      'Brand audit and consistency review',
      'Logo and clear-space rules',
      'Colour, type and layout specifications',
      'Template set for documents and presentations',
      'Accessible digital colour and type guidance',
    ],
    idealFor: [
      'Teams with inconsistent marketing materials',
      'Companies onboarding partners or freelancers',
      'Brands scaling across multiple channels',
    ],
    process: [
      'We audit existing materials and identify the gaps.',
      'We define the smallest set of rules that creates consistency.',
      'We design templates and examples for common use cases.',
      'We hand over editable files and run a team walkthrough.',
    ],
    timeline: 'Typically 2–3 weeks',
    keywords: ['brand guidelines', 'style guide', 'design system', 'brand templates', 'consistency'],
  },
  {
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    category: 'design-branding',
    subcategory: 'product',
    summary: 'Interfaces that feel obvious to use and are built on a sound product structure.',
    description: [
      'Good interface design starts with the task, not the screen. We map user flows, reduce friction and design interfaces that work with real content and real edge cases.',
      'Deliverables can stop at a tested prototype or continue through to a component library that developers can build from directly.',
    ],
    deliverables: [
      'User flows and information architecture',
      'Wireframes and interaction model',
      'High-fidelity responsive screens',
      'Clickable prototype for testing',
      'Component library and developer handoff',
    ],
    idealFor: [
      'SaaS products preparing for a redesign',
      'Teams adding a new feature or flow',
      'Founders who need to validate an idea before building',
    ],
    process: [
      'We agree the users, tasks and success measures.',
      'Flows and wireframes establish the structure before visuals.',
      'We design the key screens and test the prototype.',
      'We document components and support the build.',
    ],
    timeline: 'Typically 3–6 weeks',
    keywords: ['ui design', 'ux design', 'product design', 'prototype', 'wireframe', 'design system'],
    featured: true,
  },
  {
    slug: 'social-media-design',
    name: 'Social Media Design Kits',
    category: 'design-branding',
    subcategory: 'marketing-design',
    summary: 'A cohesive set of social templates that makes publishing faster and more consistent.',
    description: [
      'We design a flexible visual kit for the formats you actually use — carousels, quote cards, announcements, reels covers and stories — so your team can publish without reinventing the wheel.',
      'Templates are built in Canva or Figma with editable text, sensible character limits and a short usage guide.',
    ],
    deliverables: [
      'Visual direction and template system',
      'Editable templates for core formats',
      'Reels and story cover set',
      'Usage guide with do-and-don’t examples',
      'Export presets for each platform',
    ],
    idealFor: [
      'Teams publishing without a designer',
      'Brands with an inconsistent social feed',
      'Campaigns that need a fast turnaround',
    ],
    process: [
      'We review your channels, audience and current content.',
      'We agree a small set of template types and formats.',
      'We design and build the editable templates.',
      'We hand over the kit with a short training session.',
    ],
    timeline: 'Typically 1–2 weeks',
    keywords: ['social media design', 'canva templates', 'instagram templates', 'content design'],
  },
  {
    slug: 'pitch-decks-print',
    name: 'Pitch Decks, Brochures & Print',
    category: 'design-branding',
    subcategory: 'marketing-design',
    summary: 'Persuasive presentations and considered print pieces, designed to be read and remembered.',
    description: [
      'From investor decks to brochures, proposals and event materials, we bring structure and craft to documents that carry your reputation.',
      'We edit for clarity first, then design for the format — screen, print or both — and supply editable files your team can maintain.',
    ],
    deliverables: [
      'Narrative and slide structure',
      'Presentation design in Google Slides, Keynote or PowerPoint',
      'Print-ready brochures or one-pagers',
      'Image and chart treatment',
      'Editable source files and export guidance',
    ],
    idealFor: [
      'Teams preparing for a pitch or partnership',
      'Businesses that need a polished sales document',
      'Events requiring print and digital collateral',
    ],
    process: [
      'We clarify the audience, story and decision you need.',
      'We restructure the content into a clear narrative.',
      'We design the deck or document in two focused rounds.',
      'We prepare final exports and editable files.',
    ],
    timeline: 'Typically 1–2 weeks',
    keywords: ['pitch deck', 'presentation design', 'brochure', 'print design', 'proposal design'],
  },

  // Digital Marketing
  {
    slug: 'seo',
    name: 'Search Engine Optimisation',
    category: 'digital-marketing',
    subcategory: 'search',
    summary: 'Technical, on-page and content work that helps the right people find you in search.',
    description: [
      'SEO is not a trick or a monthly report full of vanity metrics. We fix the technical foundations, sharpen the pages that already have intent, and build a content plan around questions your customers actually ask.',
      'You get a prioritised roadmap, clear explanations and work that compounds over time rather than chasing algorithm rumours.',
    ],
    deliverables: [
      'Technical SEO audit',
      'Keyword and intent research',
      'On-page optimisation for priority pages',
      'Content briefs and internal linking plan',
      'Monthly tracking and plain-English reporting',
    ],
    idealFor: [
      'Websites with traffic but few enquiries',
      'Businesses starting a content programme',
      'Sites recovering from a migration or redesign',
    ],
    process: [
      'We audit the site, competitors and search landscape.',
      'You receive a prioritised roadmap with expected impact.',
      'We implement technical and on-page improvements.',
      'We measure, learn and adjust the content plan.',
    ],
    timeline: 'Audit in 1–2 weeks; ongoing work monthly',
    keywords: ['seo', 'search engine optimisation', 'technical seo', 'keyword research', 'organic search'],
    featured: true,
  },
  {
    slug: 'local-seo',
    name: 'Local SEO & Google Business Profile',
    category: 'digital-marketing',
    subcategory: 'search',
    summary: 'Show up when nearby customers search for what you offer.',
    description: [
      'For service businesses, local search is often the highest-intent channel. We optimise your Google Business Profile, local landing pages, citations and reviews process so you appear credible in the places that matter.',
      'Everything is set up to be maintained by your team, with a simple routine and clear reporting.',
    ],
    deliverables: [
      'Google Business Profile audit and optimisation',
      'Local keyword and competitor review',
      'Location page structure and copy guidance',
      'Citation consistency check',
      'Review request workflow',
    ],
    idealFor: [
      'Clinics, studios, trades and local retailers',
      'Multi-location service businesses',
      'Teams with an incomplete or unclaimed profile',
    ],
    process: [
      'We audit your profile, local pages and competitor visibility.',
      'We agree the locations and services to prioritise.',
      'We optimise profiles, pages and citations.',
      'We set up a review routine and track progress.',
    ],
    timeline: 'Typically 2–3 weeks, then ongoing',
    keywords: ['local seo', 'google business profile', 'google maps', 'local search', 'citations'],
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management',
    category: 'digital-marketing',
    subcategory: 'social',
    summary: 'A steady, on-brand social presence without the last-minute scramble.',
    description: [
      'We build a practical content rhythm around your capacity: a monthly plan, a bank of posts and a clear approval process. You keep control of your voice; we handle the structure and consistency.',
      'Reporting focuses on conversations and enquiries, not just impressions.',
    ],
    deliverables: [
      'Channel and audience review',
      'Monthly content calendar',
      'Copywriting and visual templates',
      'Scheduling and publishing support',
      'Monthly performance summary',
    ],
    idealFor: [
      'Small teams with inconsistent posting',
      'Brands launching a new channel',
      'Businesses that need help turning strategy into a routine',
    ],
    process: [
      'We review your channels, audience and best-performing content.',
      'We agree themes, cadence and approval workflow.',
      'We produce and schedule content in monthly batches.',
      'We review results and refine the next month.',
    ],
    timeline: 'Monthly retainer, starting with a 2-week setup',
    keywords: ['social media management', 'content calendar', 'instagram', 'linkedin', 'scheduling'],
  },
  {
    slug: 'paid-advertising',
    name: 'Paid Search & Social Campaigns',
    category: 'digital-marketing',
    subcategory: 'campaigns',
    summary: 'Well-structured search and social campaigns, measured against enquiries rather than clicks.',
    description: [
      'We set up campaigns with clean tracking, sensible audiences and creative that matches the landing page. Then we improve them through disciplined testing rather than constant tinkering.',
      'Ad spend is paid directly to the platform; our role is strategy, setup and optimisation.',
    ],
    deliverables: [
      'Account and campaign structure',
      'Audience and keyword planning',
      'Ad copy and creative direction',
      'Conversion tracking and landing page review',
      'Optimisation and monthly reporting',
    ],
    idealFor: [
      'Businesses with a proven offer and clear margin',
      'Teams wasting spend on poorly structured campaigns',
      'Launches that need qualified traffic quickly',
    ],
    process: [
      'We agree the offer, audience, budget and measurement plan.',
      'We build the account structure, creative and tracking.',
      'Campaigns launch with a controlled test plan.',
      'We review, optimise and report against enquiries.',
    ],
    timeline: 'Setup in 1–2 weeks; optimisation ongoing',
    keywords: ['google ads', 'meta ads', 'paid social', 'ppc', 'advertising', 'campaign'],
  },
  {
    slug: 'email-marketing',
    name: 'Email Marketing & Automation',
    category: 'digital-marketing',
    subcategory: 'campaigns',
    summary: 'Thoughtful email journeys that welcome, nurture and bring people back.',
    description: [
      'Email remains one of the few channels you own. We design the welcome sequence, the newsletter rhythm and the automations that support customers without overwhelming them.',
      'We also tidy the foundations: list segmentation, deliverability, templates and a measurement plan.',
    ],
    deliverables: [
      'List and lifecycle audit',
      'Welcome and nurture sequence',
      'Newsletter template and content plan',
      'Segmentation and automation setup',
      'Deliverability and performance review',
    ],
    idealFor: [
      'Businesses with a neglected mailing list',
      'E-commerce brands needing lifecycle flows',
      'Teams sending ad-hoc emails with no plan',
    ],
    process: [
      'We review your list, current emails and customer journey.',
      'We map the sequences and messages that matter most.',
      'We write, design and configure the emails.',
      'We test, launch and report on performance.',
    ],
    timeline: 'Typically 2–4 weeks',
    keywords: ['email marketing', 'newsletter', 'automation', 'lifecycle', 'klaviyo', 'mailchimp'],
  },
  {
    slug: 'analytics-reporting',
    name: 'Analytics & Performance Reporting',
    category: 'digital-marketing',
    subcategory: 'measurement',
    summary: 'Clean measurement and dashboards that answer real business questions.',
    description: [
      'Most analytics setups collect data without making it useful. We implement clear tracking, define the handful of metrics that matter and build a dashboard your team will actually open.',
      'Includes consent-aware setup and documentation so you know what is being measured and why.',
    ],
    deliverables: [
      'Measurement plan and KPI definition',
      'Analytics and tag configuration',
      'Conversion and event tracking',
      'Live dashboard',
      'Monthly insight summary and documentation',
    ],
    idealFor: [
      'Teams making decisions on guesswork',
      'Sites with broken or duplicated tracking',
      'Businesses preparing for a growth push',
    ],
    process: [
      'We agree the decisions you need to make and the metrics behind them.',
      'We audit and clean up existing tracking.',
      'We implement events, goals and a dashboard.',
      'We walk your team through the numbers and maintain the setup.',
    ],
    timeline: 'Typically 1–3 weeks',
    keywords: ['analytics', 'ga4', 'dashboard', 'conversion tracking', 'reporting', 'kpi'],
  },

  // Content & Writing
  {
    slug: 'website-copywriting',
    name: 'Website Copywriting',
    category: 'content-writing',
    subcategory: 'web-content',
    summary: 'Clear, confident website copy that sounds like you and gives visitors a reason to stay.',
    description: [
      'We interview you, study your customers and write copy that explains the value without jargon or filler. Structure comes first: what to say, in what order, and what the reader should do next.',
      'Every page is written for scanning, accessibility and search, with meta titles and descriptions included.',
    ],
    deliverables: [
      'Voice and messaging notes',
      'Page-by-page copy deck',
      'Headlines, calls to action and microcopy',
      'Meta titles and descriptions',
      'One revision round with rationale',
    ],
    idealFor: [
      'New websites that need copy from scratch',
      'Sites with traffic but unclear messaging',
      'Teams preparing a rebrand or repositioning',
    ],
    process: [
      'We run a discovery interview and review your existing material.',
      'We agree the page structure and key messages.',
      'We write the full copy deck for your review.',
      'We refine based on feedback and hand over final copy.',
    ],
    timeline: 'Typically 1–2 weeks',
    keywords: ['website copywriting', 'copywriter', 'messaging', 'landing page copy', 'brand voice'],
    featured: true,
  },
  {
    slug: 'seo-articles',
    name: 'SEO Articles & Blog Content',
    category: 'content-writing',
    subcategory: 'editorial',
    summary: 'Useful, well-researched articles that earn attention and support search visibility.',
    description: [
      'We write for the person who is trying to solve a problem, then structure the piece so search engines can understand it. No keyword stuffing, no generic listicles that say nothing.',
      'Each article comes with a brief, sources where relevant, internal link suggestions and meta copy.',
    ],
    deliverables: [
      'Content brief and outline',
      'Research and source notes',
      'Fully edited article',
      'Internal link and image suggestions',
      'Meta title and description',
    ],
    idealFor: [
      'Businesses building a content library',
      'Sites that need expert-led explainers',
      'Teams without in-house writing capacity',
    ],
    process: [
      'We agree topics based on intent and business relevance.',
      'You approve a brief and outline before writing.',
      'We draft, edit and fact-check the article.',
      'We deliver final copy with metadata and link notes.',
    ],
    timeline: 'Typically 3–5 working days per article',
    keywords: ['seo articles', 'blog writing', 'content writing', 'thought leadership', 'articles'],
  },
  {
    slug: 'product-descriptions',
    name: 'Product Descriptions & Catalogues',
    category: 'content-writing',
    subcategory: 'commerce',
    summary: 'Product copy that answers questions, reduces returns and helps people choose.',
    description: [
      'We turn specifications into benefits without exaggeration. Descriptions are written for the way people compare products: clear headings, honest detail and consistent structure across the catalogue.',
      'We can handle a small launch collection or a large catalogue with a repeatable template and bulk workflow.',
    ],
    deliverables: [
      'Product content template',
      'Catalogue audit and prioritisation',
      'Descriptions for agreed products',
      'Size, care and specification copy',
      'Bulk import-ready files',
    ],
    idealFor: [
      'E-commerce brands with thin product pages',
      'Retailers launching a new collection',
      'Catalogues with inconsistent product information',
    ],
    process: [
      'We review your products, audience and current pages.',
      'We create a template and tone guide.',
      'We write and quality-check the agreed batch.',
      'We deliver import-ready files and update guidance.',
    ],
    timeline: 'Typically 1–2 weeks per batch',
    keywords: ['product descriptions', 'ecommerce copy', 'catalogue copy', 'product content'],
  },
  {
    slug: 'email-newsletters',
    name: 'Email Newsletters',
    category: 'content-writing',
    subcategory: 'editorial',
    summary: 'A newsletter people open because it is genuinely useful, not because it was scheduled.',
    description: [
      'We help you find a format and rhythm that fits your expertise and capacity — whether that is a short weekly note, a monthly round-up or a customer story.',
      'Includes subject lines, preview text, accessible HTML layout and a simple performance review.',
    ],
    deliverables: [
      'Newsletter format and content plan',
      'Subject line and preview text options',
      'Written and designed email',
      'Accessible HTML build',
      'Performance review and next-issue recommendations',
    ],
    idealFor: [
      'Businesses with a list but no publishing rhythm',
      'Founders building an audience',
      'Teams that need a repeatable email format',
    ],
    process: [
      'We agree the audience, purpose and publishing cadence.',
      'We design a flexible template and content format.',
      'We write and build each issue.',
      'We review opens, clicks and replies to improve.',
    ],
    timeline: 'Setup in 1–2 weeks; ongoing per issue',
    keywords: ['newsletter', 'email copywriting', 'subscriber content', 'email design'],
  },
  {
    slug: 'scripts',
    name: 'Video & Podcast Scripts',
    category: 'content-writing',
    subcategory: 'editorial',
    summary: 'Scripts for videos and podcasts that sound natural when spoken, not read aloud.',
    description: [
      'We write for the ear: short sentences, clear transitions and a structure that keeps the listener oriented. Scripts can be tight broadcast copy or a flexible outline with talking points.',
      'We work from your research, interview notes or a short briefing call.',
    ],
    deliverables: [
      'Creative brief and narrative outline',
      'Full script or talking-points document',
      'Hook and call-to-action options',
      'Pronunciation and timing notes',
      'One revision round',
    ],
    idealFor: [
      'Explainer and brand videos',
      'Podcast intros, ad reads and trailers',
      'Course and training content',
    ],
    process: [
      'We agree the audience, length and desired response.',
      'We draft the structure and key beats for approval.',
      'We write the full script with timing in mind.',
      'We revise and deliver a record-ready document.',
    ],
    timeline: 'Typically 3–5 working days',
    keywords: ['video script', 'podcast script', 'scriptwriting', 'explainer video', 'copywriting'],
  },

  // Video & Audio
  {
    slug: 'video-editing',
    name: 'Video Editing',
    category: 'video-audio',
    subcategory: 'video-production',
    summary: 'Clean, well-paced edits that turn raw footage into something people finish watching.',
    description: [
      'We handle the practical craft: selects, pacing, sound balance, colour and captions. Whether it is a brand film, a product demo or an interview, the goal is a clear story and a professional finish.',
      'We work with your footage and brand assets, and deliver in the formats your channels need.',
    ],
    deliverables: [
      'Footage review and edit plan',
      'First cut with music and basic sound',
      'Colour correction and graphics',
      'Captions and subtitle files',
      'Platform-ready exports',
    ],
    idealFor: [
      'Brand films and product videos',
      'Interviews and event coverage',
      'Teams with footage but no editing capacity',
    ],
    process: [
      'You share footage, brand assets and references.',
      'We agree the story, length and delivery formats.',
      'We produce a first cut for feedback.',
      'We refine, caption and export final versions.',
    ],
    timeline: 'Typically 3–7 working days per video',
    keywords: ['video editing', 'brand video', 'youtube editing', 'post production', 'captions'],
    featured: true,
  },
  {
    slug: 'short-form-video',
    name: 'Short-Form Video (Reels & Shorts)',
    category: 'video-audio',
    subcategory: 'video-production',
    summary: 'Scroll-stopping short videos built for Reels, Shorts and TikTok — without losing your brand.',
    description: [
      'We edit existing footage or repurpose long-form content into tight vertical videos with strong hooks, readable captions and a clear payoff.',
      'Each batch includes format variations so you can test hooks and keep publishing without starting from zero.',
    ],
    deliverables: [
      'Hook and format planning',
      'Vertical edits with captions',
      'Sound design and music selection',
      'Cover frames and titles',
      'Batch export for each platform',
    ],
    idealFor: [
      'Brands repurposing podcasts or long videos',
      'Teams that need a consistent short-form output',
      'Campaigns requiring multiple creative variants',
    ],
    process: [
      'We review your footage and best-performing posts.',
      'We agree hooks, formats and batch size.',
      'We edit the first batch for approval.',
      'We refine and deliver platform-ready files.',
    ],
    timeline: 'Typically 2–4 working days per batch',
    keywords: ['reels', 'shorts', 'tiktok', 'short form video', 'video editing', 'social video'],
  },
  {
    slug: 'motion-graphics',
    name: 'Motion Graphics & Animation',
    category: 'video-audio',
    subcategory: 'motion',
    summary: 'Explainer animation and motion design that makes complex ideas easier to follow.',
    description: [
      'We design motion with restraint: purposeful transitions, clear typography and visuals that support the message rather than decorate it.',
      'Delivered as video, animated social assets or reusable templates for your team.',
    ],
    deliverables: [
      'Storyboard and style frames',
      '2D animation or kinetic typography',
      'Sound design and music',
      'Branded end cards and captions',
      'Final exports and source files',
    ],
    idealFor: [
      'Explaining a product or process',
      'Launch films and campaign assets',
      'Making data or abstract ideas tangible',
    ],
    process: [
      'We agree the script, length and visual direction.',
      'You approve a storyboard and style frames.',
      'We animate and add sound.',
      'We refine and deliver final files.',
    ],
    timeline: 'Typically 2–4 weeks',
    keywords: ['motion graphics', 'animation', 'explainer video', 'kinetic typography'],
  },
  {
    slug: 'podcast-production',
    name: 'Podcast Editing & Production',
    category: 'video-audio',
    subcategory: 'audio',
    summary: 'End-to-end podcast editing that makes every episode sound considered and easy to listen to.',
    description: [
      'We clean up audio, remove distractions, balance levels and add a consistent intro and outro. We can also produce show notes, chapter markers and short clips for social.',
      'You record; we handle the rest and deliver files ready for your host of choice.',
    ],
    deliverables: [
      'Audio cleanup and noise reduction',
      'Edit, level balance and loudness mastering',
      'Intro, outro and music integration',
      'Show notes and chapter markers',
      'Short clips for social',
    ],
    idealFor: [
      'Independent podcasters',
      'Brands launching a podcast',
      'Teams with a backlog of unedited episodes',
    ],
    process: [
      'You share raw recordings and brand assets.',
      'We agree the edit style and delivery format.',
      'We edit and master the episode.',
      'We deliver audio, notes and optional clips.',
    ],
    timeline: 'Typically 2–3 working days per episode',
    keywords: ['podcast editing', 'audio production', 'show notes', 'podcast clips'],
  },

  // Business Support
  {
    slug: 'virtual-assistance',
    name: 'Virtual Assistant Support',
    category: 'business-support',
    subcategory: 'operations',
    summary: 'Reliable remote support for the admin, research and coordination that slows your team down.',
    description: [
      'We help with the recurring tasks that consume founder and team time: inbox and calendar support, research, data cleanup, supplier follow-ups and simple project coordination.',
      'Support is scoped in writing, with agreed hours and a clear channel for requests, so you always know what is being handled.',
    ],
    deliverables: [
      'Task and workflow review',
      'Agreed support scope and response times',
      'Inbox, calendar and document support',
      'Research and data tasks',
      'Weekly summary of work completed',
    ],
    idealFor: [
      'Founders handling too much admin',
      'Small teams without an operations hire',
      'Busy periods and launches',
    ],
    process: [
      'We review the tasks you want to hand over.',
      'We agree scope, tools and communication rhythm.',
      'Support begins with a short trial period.',
      'We review and adjust the arrangement.',
    ],
    timeline: 'Setup in under a week; ongoing support',
    keywords: ['virtual assistant', 'admin support', 'remote assistant', 'operations support'],
  },
  {
    slug: 'data-research',
    name: 'Data Entry & Market Research',
    category: 'business-support',
    subcategory: 'research',
    summary: 'Accurate data work and focused research that gives you a clearer picture.',
    description: [
      'We clean, organise and structure data, then turn research into a concise summary you can act on. Useful for market scans, competitor reviews, supplier comparisons and CRM clean-ups.',
      'Every deliverable includes sources and assumptions so you can judge the quality for yourself.',
    ],
    deliverables: [
      'Research plan and scope',
      'Data collection and cleaning',
      'Structured spreadsheet or database',
      'Concise findings summary',
      'Source list and assumptions',
    ],
    idealFor: [
      'Teams making a market or supplier decision',
      'CRM and contact data clean-ups',
      'Projects that need reliable desk research',
    ],
    process: [
      'We agree the questions, sources and output format.',
      'We collect and clean the data.',
      'We analyse and summarise the findings.',
      'We deliver the files and walk you through them.',
    ],
    timeline: 'Typically 1–2 weeks',
    keywords: ['market research', 'data entry', 'data cleaning', 'competitor research', 'lead research'],
  },
  {
    slug: 'crm-workflows',
    name: 'CRM Setup & Workflow Automation',
    category: 'business-support',
    subcategory: 'operations',
    summary: 'A tidy CRM and simple automations so enquiries do not slip through the cracks.',
    description: [
      'We set up or clean your CRM, define the pipeline stages and automate the repetitive follow-ups. The aim is a system your team understands and actually uses.',
      'We document the workflow and train the people who will run it.',
    ],
    deliverables: [
      'CRM audit and pipeline design',
      'Contact and deal field structure',
      'Automation and follow-up setup',
      'Email and task templates',
      'Team documentation and training',
    ],
    idealFor: [
      'Teams losing track of enquiries',
      'Businesses moving from spreadsheets to a CRM',
      'Sales processes that depend on memory',
    ],
    process: [
      'We map your current enquiry-to-customer journey.',
      'We design a simple pipeline and data structure.',
      'We configure the CRM and automations.',
      'We document and train your team.',
    ],
    timeline: 'Typically 2–4 weeks',
    keywords: ['crm setup', 'hubspot', 'pipedrive', 'workflow automation', 'sales pipeline'],
  },
  {
    slug: 'customer-support',
    name: 'Customer Support Playbooks',
    category: 'business-support',
    subcategory: 'experience',
    summary: 'Support playbooks and response templates that make small teams feel consistently helpful.',
    description: [
      'We review the questions customers actually ask, then create clear macros, escalation rules and tone guidelines for your support channels.',
      'The result is faster replies, fewer repeated explanations and a support experience that still sounds human.',
    ],
    deliverables: [
      'Support journey and channel review',
      'FAQ and macro library',
      'Escalation and refund policy guidance',
      'Response tone guide',
      'Team training session',
    ],
    idealFor: [
      'Teams handling support without a playbook',
      'Businesses scaling beyond the founder',
      'Support inboxes with slow or inconsistent replies',
    ],
    process: [
      'We review recent conversations and common issues.',
      'We group questions and agree the response principles.',
      'We write macros, policies and escalation rules.',
      'We train the team and refine after two weeks.',
    ],
    timeline: 'Typically 2–3 weeks',
    keywords: ['customer support', 'help desk', 'macros', 'support playbook', 'customer experience'],
  },
  {
    slug: 'translation-localisation',
    name: 'Translation & Localisation',
    category: 'business-support',
    subcategory: 'experience',
    summary: 'Careful adaptation of your website and content for new markets — not just word-for-word translation.',
    description: [
      'We localise the parts of your digital presence that customers actually read: website pages, product copy, emails and interface strings. Tone, format and cultural references are adapted, not simply swapped.',
      'Human review is part of every project; machine translation alone is never the deliverable.',
    ],
    deliverables: [
      'Localisation scope and glossary',
      'Translated and adapted content',
      'Tone and terminology review',
      'Formatting and layout checks',
      'Final proofread by a native speaker',
    ],
    idealFor: [
      'Businesses entering a new market',
      'Websites with English-only customer journeys',
      'Product teams preparing multilingual interfaces',
    ],
    process: [
      'We agree the target market, scope and tone.',
      'We build a glossary and translate the content.',
      'A native reviewer checks accuracy and flow.',
      'We test the content in context and deliver final files.',
    ],
    timeline: 'Typically 1–3 weeks depending on volume',
    keywords: ['translation', 'localisation', 'multilingual website', 'content translation'],
  },
]

export function getCategory(slug: string): ServiceCategory | undefined {
  return categories.find((category) => category.slug === slug)
}

export function getSubcategory(categorySlug: string, subcategorySlug: string): Subcategory | undefined {
  return getCategory(categorySlug)?.subcategories.find((subcategory) => subcategory.slug === subcategorySlug)
}

export function getService(categorySlug: string, serviceSlug: string): Service | undefined {
  return services.find((service) => service.category === categorySlug && service.slug === serviceSlug)
}

export function getServiceBySlug(serviceSlug: string): Service | undefined {
  return services.find((service) => service.slug === serviceSlug)
}

export function getServicesByCategory(categorySlug: string): Service[] {
  return services.filter((service) => service.category === categorySlug)
}

export function getSubcategoryServices(categorySlug: string, subcategorySlug: string): Service[] {
  return services.filter(
    (service) => service.category === categorySlug && service.subcategory === subcategorySlug,
  )
}

export function getFeaturedServices(limit = 6): Service[] {
  return services.filter((service) => service.featured).slice(0, limit)
}

export function getRelatedServices(service: Service, limit = 3): Service[] {
  const siblings = getServicesByCategory(service.category).filter((item) => item.slug !== service.slug)
  const sameSubcategory = siblings.filter((item) => item.subcategory === service.subcategory)
  const others = siblings.filter((item) => item.subcategory !== service.subcategory)
  return [...sameSubcategory, ...others].slice(0, limit)
}

export function categoryPath(categorySlug: string): string {
  return `/services/${categorySlug}`
}

export function servicePath(service: Service): string {
  return `/services/${service.category}/${service.slug}`
}

export function searchServices(query: string): Service[] {
  const term = query.trim().toLowerCase()
  if (!term) return services

  const scored = services
    .map((service) => {
      const category = getCategory(service.category)
      const subcategory = getSubcategory(service.category, service.subcategory)
      const name = service.name.toLowerCase()
      let score = 0

      if (name === term) score += 10
      if (name.startsWith(term)) score += 6
      if (name.includes(term)) score += 4
      if (service.keywords.some((keyword) => keyword.toLowerCase().includes(term))) score += 3
      if (service.summary.toLowerCase().includes(term)) score += 2
      if (category?.name.toLowerCase().includes(term)) score += 1.5
      if (subcategory?.name.toLowerCase().includes(term)) score += 1
      if (service.description.join(' ').toLowerCase().includes(term)) score += 0.5

      return { service, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)

  return scored.map((entry) => entry.service)
}

export function countServicesInCategory(categorySlug: string): number {
  return getServicesByCategory(categorySlug).length
}
