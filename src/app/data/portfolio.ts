// All of the site's text lives here. Sources: LinkedIn and the 2027 CV.
// Written for Business Analyst, Product Owner and Product Development applications.

export type Logo = { src: string; alt: string; width: number; height: number };

// Sizes are the display size, picked so the logos look equally heavy side by side.
const logos = {
  betagro: { src: '/logos/betagro-ventures.webp', alt: 'Betagro Ventures logo', width: 116, height: 32 },
  farmsook: { src: '/logos/farmsook.webp', alt: 'Farmsook logo', width: 87, height: 44 },
  clubism: { src: '/logos/clubism.webp', alt: 'Clubism logo', width: 44, height: 44 },
  stream: { src: '/logos/stream.webp', alt: 'Stream I.T. Consulting logo', width: 115, height: 20 },
  primo: { src: '/logos/primo.webp', alt: 'Primo logo', width: 109, height: 36 },
  cp: { src: '/logos/cp-group.webp', alt: 'Charoen Pokphand Group logo', width: 42, height: 48 },
  sevenEleven: { src: '/logos/7-eleven.webp', alt: '7-Eleven logo', width: 45, height: 44 },
} satisfies Record<string, Logo>;

export type Entry = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  meta: string;
  summary?: string;
  bullets?: string[];
  link?: { label: string; href: string };
  logo?: Logo;
};

export type CaseStudy = {
  id: string;
  icon: string;
  title: string;
  role: string;
  meta: string;
  problem: string;
  actions: string[];
  result: string;
  link?: { label: string; href: string };
  logo?: Logo;
};

export const profile = {
  name: 'Theerat (Que) Punyasit',
  headline: 'Business Analyst | Product Owner | Product Development',
  roles: ['a business analyst', 'a product owner', 'a product developer'],
  location: 'Bangkok, Thailand',
  languages: 'Thai (Native), English (Professional)',
  summary:
    'I find where work gets stuck, talk it through with the people involved, and turn it into requirements a team can build, test and launch. I have done this in four internships and in two businesses of my own, Clubism and 888developer. I also study computer engineering, so I can work closely with developers.',
  email: 'vetozer6417@gmail.com',
  github: 'https://github.com/vetozer6417',
  linkedin: 'https://www.linkedin.com/in/theerat-que-punyasit-074219180',
};

export const highlights = [
  { value: '7 days', label: 'from CRM prototype to field-ready trial', source: 'Betagro Ventures (internship)' },
  { value: '110 farmers', label: 'onboarded in a 30-day ad campaign, against a target of 100', source: 'Betagro Ventures (internship)' },
  {
    value: '8M+ baht',
    label: 'in customer deposits processed by our system for venues across Thailand, with no manual checks',
    source: 'Clubism (co-founder)',
  },
  {
    value: '6,600+ bookings',
    label: 'in 7 months on a salon platform I pitched and delivered',
    source: '888developer (founder)',
  },
];

export const strengths = [
  {
    title: 'Business analysis',
    text: 'Requirements gathering, client specs, Terms of Reference, change requests and UAT.',
  },
  {
    title: 'Product ownership',
    text: 'Turning user feedback into features and a roadmap, agreeing scope, and seeing a release through to handover.',
  },
  {
    title: 'Product development',
    text: 'Field research, prototypes, trials, forecasting and growth experiments measured against targets.',
  },
  {
    title: 'Client & project management',
    text: 'Cold outreach, pitching to owners and closing deals, then coordinating the project through to handover.',
  },
];

export const experience: Entry[] = [
  {
    id: 'betagro',
    logo: logos.betagro,
    icon: 'chart',
    title: 'Betagro Ventures',
    subtitle: 'Product Development Executive (Co-op Intern), Farmsook by Farmtech',
    meta: 'Sep 2026 - Dec 2026',
    summary:
      'Farmsook provides credit-based pig feed and a farm management app to Thai farmers through partner feed stores.',
    bullets: [
      'Gathered requirements from sales reps and managers and turned them into CRM features: sales territories, Excel import, and KPI rules that match how the team counts results.',
      'Led the CRM from prototype to a field-ready trial in 7 days, instead of the 2-3 months of the standard IT process, then handed it over to Betagro IT.',
      'Built a regional pig price forecast (5 regions, 1-12 months ahead, with best-case, worst-case and risk scenarios) so sales and BD can judge credit risk. Compared 30+ approaches and chose the most accurate and explainable one.',
      'Co-ran a 30-day Meta and TikTok growth sprint that reached 300K people (2.4x target) and onboarded 110 farmers (110% of target). Changing the campaign type lifted sign-ups from 20 to 90 per phase on a smaller budget.',
      'Joined field visits in Lopburi and Udon Thani, and turned farmer insights into the CRM roadmap.',
    ],
  },
  {
    id: 'clubism',
    logo: logos.clubism,
    icon: 'star',
    title: 'Clubism',
    subtitle: 'Co-Founder & CTO',
    meta: 'Apr 2025 - Present',
    summary: 'A booking and payment platform for nightlife venues, used through LINE.',
    bullets: [
      'Work directly with venue owners to turn daily operational problems into requirements, features and releases.',
      'Replaced phone-and-chat reservations with 24/7 self-service booking, with zero double bookings. About 35% of weekend bookings now arrive while venues are closed.',
      'Stopped fake and duplicate payment slips by replacing manual checks with bank-verified ones.',
      'Grew adoption to 27 venues in 12 provinces and 100,000+ bookings.',
    ],
    link: { label: 'clubism.app', href: 'https://clubism.app/th' },
  },
  {
    id: 'stream',
    logo: logos.stream,
    icon: 'notepad',
    title: 'Stream I.T. Consulting',
    subtitle: 'Business Analyst Intern',
    meta: 'May 2026 - Jul 2026',
    bullets: [
      'Bank file-transfer system (IBM Sterling): analyzed client specs, co-designed the prototype and ran UAT bug audits.',
      "Fund transfer change request: reviewed the bank's Terms of Reference and revised the change request documents.",
      'Helped manage the project timeline and piloted a Jira backlog to track requirements and tasks.',
    ],
  },
  {
    id: '888developer',
    icon: 'handshake',
    title: '888developer',
    subtitle: 'Founder & Project Lead (client projects)',
    meta: 'Feb 2026 - Present',
    bullets: [
      'Run client projects from start to finish: finding the client, closing the deal, requirements, delivery and handover.',
      'Won Bright Hair Studio through cold outreach and a pitch to the owner. The platform is now its core booking system, with 6,600+ bookings in 7 months.',
      'Coordinated trilingual websites for Thonburi Market Place, where international visitors are now 21% of traffic, and the law firm Dej-Udom & Associates.',
      'Handled the build as well, so scope, timeline and technical trade-offs were agreed directly with each client.',
    ],
  },
  {
    id: 'primo',
    logo: logos.primo,
    icon: 'briefcase',
    title: 'Primo World',
    subtitle: 'Business Development Intern',
    meta: 'Jun 2025 - Jul 2025',
    bullets: [
      'Supported the CEO on B2B CRM deals: client meetings, requirements gathering, product demos and proposals.',
      'Prospected enterprise clients through cold calls, lead generation and tech-exhibition networking.',
    ],
  },
  {
    id: 'cp',
    logo: logos.cp,
    icon: 'computer',
    title: 'Charoen Pokphand Group',
    subtitle: 'Frontend Developer Intern, Risk Management',
    meta: 'May 2024 - Jul 2024',
    bullets: [
      "Built features for the parent company's executive dashboard, used to oversee risk across subsidiaries.",
      'Designed UX/UI in Figma and ran end-to-end tests.',
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'farmsook-crm',
    logo: logos.farmsook,
    icon: 'data',
    title: 'Farmsook CRM',
    role: 'Product Development Intern, Betagro Ventures',
    meta: '2026',
    problem:
      'The field sales team needed one place for customer and partner data, and the standard IT process would have taken 2-3 months.',
    actions: [
      'Gathered requirements from sales reps and managers.',
      'Turned them into sales territories, KPI dashboards, coverage maps and Excel import with duplicate checks.',
      'Ran user testing, then handed the product over to Betagro IT.',
    ],
    result: 'A field-ready trial in 7 days, in Thai and English, with 4 user roles and 6 core modules.',
  },
  {
    id: 'price-forecast',
    logo: logos.farmsook,
    icon: 'chart',
    title: 'Pig price forecast',
    role: 'Product Development Intern, Betagro Ventures',
    meta: '2026',
    problem: 'Sales and BD had to judge credit risk before giving farmers feed on credit, without a view of future prices.',
    actions: [
      'Built a forecast for 5 regions, 1-12 months ahead, with best-case, worst-case and risk scenarios.',
      'Compared 30+ approaches, including machine learning, on past prices.',
      'Chose a simpler statistical model because it was the most accurate and the easiest to explain.',
    ],
    result: 'Called price direction right 3 times in 4, and was 12-27% more accurate than assuming flat prices.',
  },
  {
    id: 'smart-shelf',
    logo: logos.sevenEleven,
    icon: 'desk',
    title: 'AI-Smart Shelf Analytics',
    role: 'Project Manager & Frontend Developer, capstone with Gosoft',
    meta: 'Aug 2025 - May 2026',
    problem: '7-Eleven store staff check shelves against the planogram by walking the aisles.',
    actions: [
      'Led a 5-person team, with milestone planning and biweekly reviews with Gosoft to agree scope, model choices and risks.',
      'Moved misplaced-item detection to future work to protect the core release.',
      'Added a one-tap Top-10 product picker, so staff can fix AI mistakes without retaking the photo.',
    ],
    result:
      'Staff take one shelf photo and see missing and extra products. The AI reached 88.6% product-family recall in its top 5 results.',
  },
  {
    id: 'clubism-booking',
    logo: logos.clubism,
    icon: 'star',
    title: 'Clubism self-service booking',
    role: 'Product lead and co-founder',
    meta: '2025 - Present',
    problem: 'Venues handled reservations by phone and chat, and staff checked payment slips by hand.',
    actions: [
      'Started with one venue and a Figma wireframe, then improved the product with each new venue.',
      "Designed table booking inside each venue's LINE account, with no app to download.",
      'Replaced manual slip checks with bank verification.',
    ],
    result: 'Zero double bookings, and about 35% of weekend bookings now arrive while venues are closed.',
    link: { label: 'clubism.app', href: 'https://clubism.app/th' },
  },
];

export const clientProjects: CaseStudy[] = [
  {
    id: 'bright-hair',
    icon: 'handshake',
    title: 'Bright Hair Studio',
    role: 'Dealmaker and project lead',
    meta: '2026',
    problem: 'The salon took bookings through LINE, Facebook and Instagram chats, Excel and paper.',
    actions: [
      'Found the client myself: contacted the owner by message and email, pitched the idea and closed the deal.',
      'Scoped one booking platform to replace the chats, Excel and paper.',
      'Delivered it end to end, with online payments, notifications and campaign shortlinks.',
    ],
    result:
      "Now the salon's core booking system: 6,600+ bookings in 7 months, a third made online, and 1,600+ traced back to their social channel.",
    link: { label: 'brighthairstudio.com', href: 'https://brighthairstudio.com/th' },
  },
  {
    id: 'thonburi',
    icon: 'globe',
    title: 'Thonburi Market Place',
    role: 'Dealmaker and project coordinator',
    meta: '2026',
    problem: 'The market relied on Facebook and TikTok, and wanted to reach international visitors.',
    actions: [
      'Ran the project from the first deal to handover.',
      'Scoped a Thai, English and Chinese website where visitors can explore stores before they arrive.',
      'Added online forms for partner applications and customer feedback.',
    ],
    result: 'International visitors make up 21% of traffic, led by Singapore, the US and Taiwan.',
    link: { label: 'thonburimarketplace.com', href: 'https://www.thonburimarketplace.com/th' },
  },
  {
    id: 'dej-udom',
    icon: 'briefcase',
    title: 'Dej-Udom & Associates',
    role: 'Dealmaker and project coordinator',
    meta: 'Website, backend and CMS',
    problem:
      'This Bangkok law firm, established in 1986, had a legacy website that had not changed in about 10 years, so it had little online exposure to companies and people coming to Thailand.',
    actions: [
      'Ran the project from the first deal to handover, coordinating with the firm throughout.',
      'Replaced the legacy site with a new landing page, backend and content management system (CMS), built from scratch with Next.js and a CDN.',
      'Organized a wide range of legal services, with online pre-screening for visas, work permits, trademarks and company set-up.',
    ],
    result: 'Business inquiries from 30+ countries since the new site went live. It runs in Thai, English and Chinese, with a CMS for the firm to manage its own content.',
    link: { label: 'dejudomlaw.com', href: 'https://dejudomlaw.com/' },
  },
];

export const otherProjects = [
  {
    title: 'Traffic-AI IoT System',
    text: 'Course project, 5-person team. An adaptive traffic light prototype that counts cars in 3 lanes and gives the busiest one the green light.',
  },
  {
    title: 'Zongggd | ซองดี',
    text: 'Moved a print shop from manual order intake to online ordering, open 24/7.',
    link: { label: 'zongggd.com', href: 'https://www.zongggd.com/' },
  },
  {
    title: 'Kasalong Premium Thai Rice',
    text: 'A company website in Thai and English, prototyped in Figma and tracked with Google Analytics.',
    link: { label: 'kasalongrice.com', href: 'https://www.kasalongrice.com' },
  },
];

export const skills: { label: string; icon: string; items: string[] }[] = [
  {
    label: 'Business analysis',
    icon: 'notepad',
    items: [
      'Requirements Gathering',
      'Stakeholder Management',
      'User Testing & UAT',
      'KPI Dashboards',
      'Time-Series Forecasting',
      'Accounting Fundamentals',
    ],
  },
  {
    label: 'Product & growth',
    icon: 'star',
    items: ['Product Ownership', 'CRM', 'Business Development', 'Growth Marketing', 'SEO'],
  },
  {
    label: 'Tools',
    icon: 'tools',
    items: [
      'Jira',
      'Miro',
      'Microsoft Office',
      'Google Analytics',
      'Semrush',
      'Meta Ads Manager',
      'TikTok Ads Manager',
      'Adobe',
    ],
  },
  { label: 'Data', icon: 'data', items: ['SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Machine Learning'] },
  {
    label: 'Technical background',
    icon: 'computer',
    items: ['React, Next.js, NestJS', 'Git', 'Payment gateways', 'AWS, Google Cloud, Huawei Cloud', 'Cloudflare'],
  },
];

export const education = [
  {
    school: 'Chulalongkorn University',
    detail: 'B.Eng. Computer Engineering & Digital Technology',
    meta: 'Aug 2023 - May 2027 (expected)',
    note: 'Second-Class Honours (expected). Coursework completed in 3.5 years.',
    logo: '/chula-logo.webp',
  },
  {
    school: 'Samakkhi Witthayakhom School',
    detail: 'Secondary school',
    meta: 'M.1 - M.6 (Grades 7-12)',
    note: 'Chiang Rai, Thailand',
  },
  {
    school: 'Benson Polytechnic High School',
    detail: 'Exchange student, Youth For Understanding (YFU)',
    meta: 'Apr 2019 - Mar 2020',
    note: 'Portland, Oregon, USA',
  },
];

export const award = {
  title: 'Outstanding Entrepreneur Award',
  thaiTitle: 'รางวัลผู้ประกอบการดีเด่น',
  detail: 'CEDT, Faculty of Engineering, Chulalongkorn University',
  meta: '14 Dec 2026',
  certificate: { src: '/award/certificate-scan.jpg', width: 1600, height: 1131 },
  ceremony: { src: '/award/ceremony.jpg', width: 1200, height: 900 },
};

export const certificates = [
  {
    title: 'Microservices and CI/CD Pipeline Builder',
    issuer: 'Amazon Web Services (AWS)',
    meta: 'Nov 2025',
    image: '/aws-logo.jpg',
  },
  { title: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', meta: 'Jun 2025', image: '/isc2-logo.png' },
  { title: 'HCCDA - Tech Essentials', issuer: 'Huawei Cloud', meta: 'Apr 2025', image: '/huawei-cloud.png' },
];
