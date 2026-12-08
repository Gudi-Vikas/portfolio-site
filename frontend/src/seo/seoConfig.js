export const SITE_URL = 'https://vikasgudi.vercel.app';
export const SITE_NAME = 'Vikas Gudi';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const PORTRAIT_IMAGE = `${SITE_URL}/author2.png`;

export const PERSON_PROFILE = {
  name: 'Vikas Gudi',
  alternateName: 'Gudi Vikas',
  jobTitle: 'Software Engineer & Full-Stack Developer',
  description:
    'Computer Science undergraduate at Uttaranchal University (2024–2028) and full-stack developer building production web platforms with React, Node.js, Express.js, and PostgreSQL.',
  email: 'vikasgudii@gmail.com',
  location: 'Kukatpally, Hyderabad, Telangana, India',
  github: 'https://github.com/Gudi-Vikas',
  linkedin: 'https://www.linkedin.com/in/vikas-gudi',
  leetcode: 'https://leetcode.com/u/retryForever/',
  university: 'Uttaranchal University, Dehradun',
  organization: 'Uttaranchal University Computer Science Club (UUCSC)',
  skills: [
    'C++',
    'JavaScript',
    'React',
    'Next.js',
    'Node.js',
    'Express.js',
    'Vite',
    'HTML',
    'CSS',
    'PostgreSQL',
    'MongoDB',
    'SQL',
    'REST APIs',
    'JWT',
    'Role-Based Access Control (RBAC)',
    'PostgreSQL Row-Level Security (RLS)',
    'Docker',
    'Redis',
    'BullMQ',
    'Socket.IO',
    'MinIO',
    'Git',
    'Razorpay Route',
    'Webhooks',
    'Data Structures & Algorithms',
    'Computer Networks',
  ],
};

export const PROJECT_SUMMARIES = [
  {
    id: 'algo-arena-2026',
    name: 'Algo Arena 2026 — Event Platform',
    url: 'https://algoarena.uucsc.in',
    secondaryUrl: 'https://uucsc.in',
    role: 'Event Lead & Full-Stack Developer',
    started: '2026',
    completed: 'Algo Arena 2026',
    description:
      'Built and operated the Algo Arena event platform at UUCSC, Uttaranchal University for timed quiz rounds and DSA coding challenges, supporting around 200 live participants with zero reported platform errors and asynchronous BullMQ/Redis judging.',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'MinIO'],
  },
  {
    id: 'invoice-management-system',
    name: 'Ultrakey Invoice SaaS Platform',
    url: 'https://ultrakeyinvoice.vercel.app/',
    secondaryUrl: 'https://adminultrakeyinvoice.vercel.app/',
    role: 'Full-Stack Developer',
    started: '2026',
    completed: 'In development',
    description:
      'Multi-tenant B2B invoicing and quotation SaaS platform featuring PostgreSQL Row-Level Security across 14 tenant-scoped tables, RBAC, immutable double-entry accounting ledger, Razorpay Route split payments with verified webhooks, and Socket.IO notifications.',
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'Row-Level Security', 'RBAC', 'Socket.IO', 'Razorpay Route', 'JWT', 'Docker'],
  },
  {
    id: 'test-exam-preparation',
    name: 'Test & Exam Preparation Platform',
    url: `${SITE_URL}/projects`,
    role: 'Full-Stack Developer',
    started: '2025',
    completed: '2026',
    description:
      'Full-stack learning and exam-preparation platform for subject-based test series, study materials, progress tracking, JWT-protected routes, Cloudinary media delivery, Stripe payments, and an admin content dashboard.',
    technologies: ['React', 'React Router', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Stripe'],
  },
];

export const ROUTE_SEO = {
  '/': {
    title: 'Vikas Gudi — Software Engineer & Full-Stack Developer',
    description:
      'Official portfolio of Vikas Gudi (Gudi Vikas), Software Engineer and Full-Stack Developer from Hyderabad & Uttaranchal University. Builder of Algo Arena 2026 and Ultrakey Invoice SaaS with React, Node.js, Express.js, and PostgreSQL.',
    keywords:
      'Vikas Gudi, Gudi Vikas, Vikas Gudi portfolio, Software Engineer, Full-Stack Developer, React Developer, Node.js Developer, PostgreSQL, Uttaranchal University, UUCSC, Algo Arena, Ultrakey Invoice, Hyderabad',
    ogType: 'profile',
    breadcrumbName: 'Home',
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/about': {
    title: 'About Vikas Gudi — B.Tech CSE, LeetCode & Full-Stack Engineering',
    description:
      'About Vikas Gudi: B.Tech Computer Science and Engineering undergraduate at Uttaranchal University (2024–2028, 88.00% aggregate), 268+ LeetCode problems solved, and full-stack software engineering experience.',
    keywords:
      'About Vikas Gudi, Vikas Gudi education, Uttaranchal University, Narayana Group of Institutions, LeetCode retryForever, Full-Stack Engineer',
    ogType: 'profile',
    breadcrumbName: 'About',
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/projects': {
    title: 'Projects by Vikas Gudi — Algo Arena, Ultrakey Invoice SaaS & More',
    description:
      'Full-stack software engineering projects by Vikas Gudi: Algo Arena 2026 event & DSA judging platform, Ultrakey Invoice multi-tenant B2B SaaS with PostgreSQL RLS & Razorpay, and Test & Exam Preparation Platform.',
    keywords:
      'Vikas Gudi projects, Algo Arena 2026, Ultrakey Invoice SaaS, PostgreSQL RLS, BullMQ Redis code judge, React Node.js projects',
    ogType: 'website',
    breadcrumbName: 'Projects',
    priority: '0.9',
    changefreq: 'weekly',
  },
  '/skills': {
    title: 'Technical Skills — Vikas Gudi | React, Node.js, PostgreSQL, Docker, Redis',
    description:
      'Technical skills of Vikas Gudi across C++, JavaScript, React, Next.js, Node.js, Express.js, PostgreSQL, MongoDB, Row-Level Security, RBAC, Docker, Redis, BullMQ, Socket.IO, Razorpay Route, and DSA.',
    keywords:
      'Vikas Gudi skills, C++, JavaScript, React, Next.js, Node.js, Express.js, PostgreSQL, Row-Level Security, Docker, Redis, BullMQ, DSA',
    ogType: 'website',
    breadcrumbName: 'Skills',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/experience': {
    title: 'Experience — Vikas Gudi | Technical Associate & Algo Arena Event Lead at UUCSC',
    description:
      'Experience of Vikas Gudi as Technical Associate and Algo Arena Event Lead at Uttaranchal University Computer Science Club (UUCSC), leading live tech event operations and full-stack delivery for ~200 participants.',
    keywords:
      'Vikas Gudi experience, UUCSC, Uttaranchal University Computer Science Club, Algo Arena Event Lead, Technical Associate',
    ogType: 'website',
    breadcrumbName: 'Experience',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/contact': {
    title: 'Contact Vikas Gudi — Software Engineering & Full-Stack Inquiries',
    description:
      'Contact Vikas Gudi (Kukatpally, Hyderabad) for software engineering opportunities, full-stack development roles, or project inquiries via email, LinkedIn, GitHub, or LeetCode.',
    keywords:
      'Contact Vikas Gudi, vikasgudii@gmail.com, Vikas Gudi LinkedIn, Vikas Gudi GitHub, Hyderabad Software Engineer',
    ogType: 'website',
    breadcrumbName: 'Contact',
    priority: '0.7',
    changefreq: 'monthly',
  },
};

export function normalizeRoutePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return ROUTE_SEO[cleaned] ? cleaned : '/';
}

export function getRouteMeta(pathname = '/') {
  const normalized = normalizeRoutePath(pathname);
  const route = ROUTE_SEO[normalized] || ROUTE_SEO['/'];
  const canonical = normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;

  return {
    ...route,
    pathname: normalized,
    canonical,
    image: DEFAULT_OG_IMAGE,
  };
}

export function buildStructuredData(pathname = '/') {
  const meta = getRouteMeta(pathname);
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: PERSON_PROFILE.name,
    alternateName: PERSON_PROFILE.alternateName,
    url: `${SITE_URL}/`,
    image: PORTRAIT_IMAGE,
    email: `mailto:${PERSON_PROFILE.email}`,
    jobTitle: PERSON_PROFILE.jobTitle,
    description: PERSON_PROFILE.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Uttaranchal University',
        sameAs: 'https://www.uudoon.in/',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Narayana Group of Institutions',
      },
    ],
    memberOf: {
      '@type': 'Organization',
      name: PERSON_PROFILE.organization,
      url: 'https://uucsc.in',
    },
    knowsAbout: PERSON_PROFILE.skills,
    sameAs: [
      PERSON_PROFILE.github,
      PERSON_PROFILE.linkedin,
      PERSON_PROFILE.leetcode,
    ],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: `${PERSON_PROFILE.name} — Portfolio`,
    alternateName: `${PERSON_PROFILE.alternateName} Portfolio`,
    url: `${SITE_URL}/`,
    description: ROUTE_SEO['/'].description,
    author: { '@id': personId },
    inLanguage: 'en',
  };

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  if (meta.pathname !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbName,
      item: meta.canonical,
    });
  }

  const pageNode = {
    '@type': meta.pathname === '/' || meta.pathname === '/about' ? 'ProfilePage' : 'WebPage',
    '@id': `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
    inLanguage: 'en',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  };

  const graph = [personNode, websiteNode, pageNode];

  if (meta.pathname === '/projects' || meta.pathname === '/') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${SITE_URL}/projects#project-list`,
      name: 'Software Engineering Projects by Vikas Gudi',
      itemListElement: PROJECT_SUMMARIES.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: project.name,
          description: project.description,
          url: project.url,
          applicationCategory: 'WebApplication',
          operatingSystem: 'Web',
          author: { '@id': personId },
          keywords: project.technologies.join(', '),
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
