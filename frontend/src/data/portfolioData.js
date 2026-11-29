import linkedInLogo from '../assets/images/linkedIn.png';
import gmailLogo from '../assets/images/gmail.png';
import githubWhiteLogo from '../assets/images/github-white.png';
import restApiLogo from '../assets/images/rest-api-icon.png';
import jwtLogo from '../assets/images/Jwt--Streamline-Svg-Logos.svg';
import rbacLogo from '../assets/images/rbac.jpeg';
import bullMqLogo from '../assets/images/bullmq-dark.png';
import webhookLogo from '../assets/images/Webhook--Streamline-Core.png';
import dataStructuresLogo from '../assets/images/data_structer.png';
import computerNetworksLogo from '../assets/images/computer_network.png';
import resume from '../assets/resume.pdf';
import algoArenaEventImage from '../assets/project_1_eventplatform/DSC_3497.webp';
import algoArenaQuizImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-07-19.webp';
import algoArenaLaunchImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-14-46.webp';
import algoArenaDsaImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-15-04.webp';
import algoArenaArchitecture from '../assets/project_1_eventplatform/algo-arena-architecture.svg';
import algoArenaEventImageTwo from '../assets/project_1_eventplatform/DSC_3521.webp';
import algoArenaHomeImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 20-59-07.webp';
import algoArenaQuizRoundImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-09-37.webp';
import algoArenaQuizQuestionImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-10-01.webp';
import algoArenaQuizSubmitImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-10-07.webp';
import algoArenaContestOverviewImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-13-38.webp';
import algoArenaDsaLoginImage from '../assets/project_1_eventplatform/Screenshot from 2026-09-21 22-04-14.webp';
import algoArenaDsaRunImage from '../assets/project_1_eventplatform/Screenshot from 2026-09-21 22-07-04.webp';
import testExamHomeImage from '../assets/textbook_project2/1.webp';
import testExamUpdatesImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-07-11.webp';
import testExamProgressImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-07-16.webp';
import testExamSeriesImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-12-02.webp';
import testExamResultsImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-12-10.webp';
import testExamProfileImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-12-39.webp';
import testExamAdminUsersImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-16-33.webp';
import testExamAdminNewsImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-16-37.webp';
import invoiceDashboardImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-14-25.webp';
import invoiceCustomersImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-14-41.webp';
import invoiceCreateImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-14-58.webp';
import invoicePreviewImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-15-19.webp';
import invoiceDetailsImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-15-23.webp';
import invoicePaymentsImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-15-41.webp';
import invoiceAnalyticsImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-15-56.webp';
import invoiceSettingsImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-16-15.webp';
import invoiceProductsImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-16-19.webp';
import invoiceProfileImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-16-24.webp';
import invoiceTeamImage from '../assets/invoice_project3/Screenshot From 2026-11-29 22-16-29.webp';
import algoArenaMain from '../assets/project_1_eventplatform/main.webp'
import textbook from '../assets/textbook_project2/textbook.webp'
const devicon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const conceptIcon = (name) => `https://api.iconify.design/mdi:${name}.svg?color=%23f5f5f5`;

// Edit this file to update the portfolio. It replaces the former API/database data.
export const portfolioData = {
  contact: {
    location: 'Kukatpally, Hyderabad',
    email: 'vikasgudii@gmail.com',
    github: 'https://github.com/Gudi-Vikas',
    linkedin: 'https://www.linkedin.com/in/vikas-gudi',
    leetcode: 'https://leetcode.com/u/retryForever/',
  },
  resume,
  socialMedia: [
    { name: 'GitHub', logo: githubWhiteLogo, link: 'https://github.com/Gudi-Vikas' },
    { name: 'LinkedIn', logo: linkedInLogo, link: 'https://www.linkedin.com/in/vikas-gudi' },
    { name: 'LeetCode', logo: 'https://cdn.simpleicons.org/leetcode/FFA116', link: 'https://leetcode.com/u/retryForever/' },
    { name: 'Email', logo: gmailLogo, link: 'mailto:vikasgudii@gmail.com' },
  ],
  proofPoints: [
    { value: '~200', label: 'live event participants' },
    { value: '0', label: 'reported platform errors' },
    { value: '14', label: 'RLS-protected tenant tables' },
    { value: '268+', label: 'LeetCode problems solved' },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science and Engineering',
      institution: 'Uttaranchal University, Dehradun',
      period: '2024 - 2028',
      score: '88.00% aggregate',
    },
    {
      degree: 'Senior Secondary (Class XII)',
      institution: 'Narayana Group of Institutions',
      period: '2024',
      score: '96.10%',
    },
    {
      degree: 'Secondary (Class X)',
      institution: 'Narayana E Techno School, Hyderabad',
      period: '2022',
      score: '98.00%',
    },
  ],
  problemSolving: {
    total: '268+',
    breakdown: '123 Easy · 133 Medium · 12 Hard',
    streak: '193 active days · 103-day max streak',
    url: 'https://leetcode.com/u/retryForever/',
  },
  experience: {
    organization: 'Uttaranchal University Computer Science Club (UUCSC)',
    title: 'Technical Associate & Algo Arena Event Lead',
    period: 'Feb 2025 - Present',
    summary: 'I lead the technical and on-ground delivery of Algo Arena, combining full-stack development with participant operations, volunteer coordination, sponsor outreach, and live event execution.',
    highlights: [
      'Planned and ran the live event, coordinating registrations, promotion, volunteers, lab logistics, timelines, and participant support.',
      'Built and operated the event platform for timed quiz rounds and DSA coding challenges.',
      'Connected the club registration website, event platform, and on-site workflow into one participant journey.',
      'Helped grow participation from roughly 60 to around 200 through sponsor outreach, promotional work, and event marketing.',
      'Led a team for a flagship university event, coordinating people, timelines, and on-ground execution.',
    ],
    strengths: [
      {
        title: 'End-to-end engineering',
        detail: 'I work beyond the interface - from secure backend workflows and database design to payments and asynchronous processing.',
      },
      {
        title: 'Delivery under real constraints',
        detail: 'I have operated software for a live event with around 200 participants and zero reported platform errors.',
      },
      {
        title: 'Ownership with collaboration',
        detail: 'I pair technical delivery with event operations, team leadership, volunteers, sponsors, and participant experience.',
      },
    ],
  },
  skills: [
    { id: 'cplusplus', category: 'Programming Languages', name: 'C++', image: devicon('cplusplus'), link: 'https://isocpp.org/' },
    { id: 'javascript', category: 'Programming Languages', name: 'JavaScript', image: devicon('javascript'), link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },

    { id: 'react', category: 'Frameworks & Runtime', name: 'React', image: devicon('react'), link: 'https://react.dev/' },
    { id: 'nextjs', category: 'Frameworks & Runtime', name: 'Next.js', image: devicon('nextjs'), link: 'https://nextjs.org/' },
    { id: 'nodejs', category: 'Frameworks & Runtime', name: 'Node.js', image: devicon('nodejs'), link: 'https://nodejs.org/' },
    { id: 'express', category: 'Frameworks & Runtime', name: 'Express.js', image: devicon('express'), link: 'https://expressjs.com/' },
    { id: 'vite', category: 'Frameworks & Runtime', name: 'Vite', image: devicon('vitejs'), link: 'https://vite.dev/' },
    { id: 'html', category: 'Frameworks & Runtime', name: 'HTML', image: devicon('html5'), link: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
    { id: 'css', category: 'Frameworks & Runtime', name: 'CSS', image: devicon('css3'), link: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },

    { id: 'postgresql', category: 'Databases & Backend', name: 'PostgreSQL', image: devicon('postgresql'), link: 'https://www.postgresql.org/' },
    { id: 'mongodb', category: 'Databases & Backend', name: 'MongoDB', image: devicon('mongodb'), link: 'https://www.mongodb.com/' },
    { id: 'sql', category: 'Databases & Backend', name: 'SQL', image: conceptIcon('database-outline'), link: 'https://en.wikipedia.org/wiki/SQL' },
    { id: 'rest', category: 'Databases & Backend', name: 'REST APIs', image: restApiLogo, link: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
    { id: 'jwt', category: 'Databases & Backend', name: 'JWT', image: jwtLogo, link: 'https://jwt.io/' },
    { id: 'rbac', category: 'Databases & Backend', name: 'RBAC', image: rbacLogo, link: 'https://en.wikipedia.org/wiki/Role-based_access_control' },
    { id: 'rls', category: 'Databases & Backend', name: 'Row-Level Security', image: conceptIcon('database-lock-outline'), link: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html' },

    { id: 'docker', category: 'Tools & Technologies', name: 'Docker', image: devicon('docker'), link: 'https://www.docker.com/' },
    { id: 'redis', category: 'Tools & Technologies', name: 'Redis', image: devicon('redis'), link: 'https://redis.io/' },
    { id: 'bullmq', category: 'Tools & Technologies', name: 'BullMQ', image: bullMqLogo, link: 'https://docs.bullmq.io/' },
    { id: 'socketio', category: 'Tools & Technologies', name: 'Socket.IO', image: 'https://cdn.simpleicons.org/socketdotio/ffffff', link: 'https://socket.io/' },
    { id: 'minio', category: 'Tools & Technologies', name: 'MinIO', image: 'https://cdn.simpleicons.org/minio/C72E49', link: 'https://min.io/' },
    { id: 'git', category: 'Tools & Technologies', name: 'Git', image: devicon('git'), link: 'https://git-scm.com/' },
    { id: 'postman', category: 'Tools & Technologies', name: 'Postman', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg', link: 'https://www.postman.com/' },
    { id: 'autocannon', category: 'Tools & Technologies', name: 'Autocannon', image: 'https://raw.githubusercontent.com/mcollina/autocannon/master/autocannon-logo-icon-1000px.png', link: 'https://github.com/mcollina/autocannon' },
    { id: 'razorpay', category: 'Tools & Technologies', name: 'Razorpay Route', image: 'https://cdn.simpleicons.org/razorpay', link: 'https://razorpay.com/docs/route/' },
    { id: 'webhooks', category: 'Tools & Technologies', name: 'Webhooks', image: webhookLogo, link: 'https://developer.mozilla.org/en-US/docs/Web/API/Webhooks' },

    { id: 'dsa', category: 'Core Concepts', name: 'Data Structures & Algorithms', image: dataStructuresLogo, link: 'https://leetcode.com/u/retryForever' },
    { id: 'networks', category: 'Core Concepts', name: 'Computer Networks', image: computerNetworksLogo, link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
  ],
  projects: [
   
    {
      id: 'algo-arena-2026',
      title: 'Algo Arena 2026 — Event Platform',
      image: algoArenaEventImage,
      images: [
        algoArenaMain,
        algoArenaEventImage,
        algoArenaHomeImage,
        algoArenaDsaRunImage,
        algoArenaQuizImage,
        algoArenaQuizRoundImage,
        algoArenaQuizQuestionImage,
        algoArenaQuizSubmitImage,
        algoArenaContestOverviewImage,
        algoArenaLaunchImage,
        algoArenaDsaLoginImage,
        algoArenaDsaImage,
        algoArenaEventImageTwo,
        algoArenaArchitecture,
      ],
      description: 'Led Algo Arena at UUCSC, Uttaranchal University, while building and operating the event platform for timed quiz rounds and DSA coding challenges. The production system supported around 200 participants on event day with zero reported platform errors.',
      role: 'Event Lead & Full-Stack Developer',
      highlights: [
        'Built the quiz and DSA competition platform from scratch, including an admin workflow for rounds, questions, problems, and results.',
        'Implemented custom code execution and judging with LocalExecutor, supporting submissions in C, C++, Java, JavaScript/Node.js, and Python.',
        'Ran the production experience for around 200 participants, with a PIN-protected quiz flow, timed rounds, and hidden-test code evaluation.',
        'Improved the registration experience and drove participation from roughly 60 to around 200 through sponsor outreach, promotional videos, refreshments, and event marketing.',
        'Owned end-to-end delivery: event branding, sponsor collaboration, technical infrastructure, participant experience, and on-ground execution.',
        'Source available on request.'
      ],
      decisions: [
        { title: 'Asynchronous judging', detail: 'Queued submissions through BullMQ and Redis for LocalExecutor evaluation and PostgreSQL tracking so code judging did not block participants.' },
        { title: 'Reliable event-day flow', detail: 'Used timed, PIN-protected quiz rounds and hidden-test evaluation to keep the competition controlled and fair.' },
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'MinIO'],
      started: '2026',
      completed: 'Algo Arena 2026',
      links: [
        { label: 'Visit UUCSC', url: 'https://uucsc.in' },
        { label: 'Visit Algo Arena', url: 'https://algoarena.uucsc.in' },
      ],
    }, {
      id: 'invoice-management-system',
      title: 'Ultrakey Invoice SaaS Platform',
      image: invoiceDashboardImage,
      images: [
        invoiceDashboardImage,
        invoiceCustomersImage,
        invoiceCreateImage,
        invoicePreviewImage,
        invoiceDetailsImage,
        invoicePaymentsImage,
        invoiceAnalyticsImage,
        invoiceSettingsImage,
        invoiceProductsImage,
        invoiceProfileImage,
        invoiceTeamImage,
      ],
      description: 'A multi-tenant B2B invoicing and quotation platform for creating, sharing, collecting, and accounting for payments. It combines tenant workspaces, a client portal, Razorpay-powered payment flows, a double-entry ledger, and a separate platform-admin control plane.',
      role: 'Full-Stack Developer',
      highlights: [
        'Designed database-enforced tenant isolation with PostgreSQL Row-Level Security across 14 tenant-scoped tables and transaction-scoped tenant context.',
        'Built the invoice and quotation lifecycle: line-item creation, GST calculations, secure magic-link sharing, PDF generation, email delivery, and quote-to-invoice conversion.',
        'Integrated Razorpay Checkout and Route for online collections, vendor-linked split payments, OAuth onboarding, verified webhooks, and idempotent event processing.',
        'Implemented immutable double-entry accounting, real-time Socket.IO notifications, workspace/team roles, subscription limits, and a separate master-admin panel for tenants, plans, and billing.'
      ],
      decisions: [
        { title: 'Database-enforced isolation', detail: 'PostgreSQL Row-Level Security and transaction-scoped tenant context prevent cross-tenant access at the data layer.' },
        { title: 'Financial integrity', detail: 'An immutable double-entry ledger, database constraints, and row locking make transaction workflows safe under concurrent requests.' },
        { title: 'Payment resilience', detail: 'HMAC-SHA256 webhook verification and idempotent processing prevent duplicate payment events from changing financial state twice.' },
      ],
      technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'Row-Level Security', 'RBAC', 'Socket.IO', 'Razorpay Route', 'JWT', 'Docker'],
      started: '2026',
      completed: 'In development',
      links: [
        { label: 'View Live App', url: 'https://ultrakeyinvoice.vercel.app/' },
        { label: 'View Admin Panel', url: 'https://adminultrakeyinvoice.vercel.app/' },
      ],
    }, {
      id: 'test-exam-preparation',
      title: 'Test & Exam Preparation Platform',
      image: testExamHomeImage,
      images: [
        textbook,
        testExamHomeImage,
        testExamUpdatesImage,
        testExamProgressImage,
        testExamSeriesImage,
        testExamResultsImage,
        testExamProfileImage,
        testExamAdminUsersImage,
        testExamAdminNewsImage,
      ],
      description: 'A full-stack learning and exam-preparation platform where students can explore study materials, take subject-based test series, review results, and track their progress. A dedicated admin panel supports user oversight and content publishing.',
      role: 'Full-Stack Developer',
      highlights: [
        'Built a responsive student experience covering exam categories, news and current-affairs content, protected tests, results, and profile progress.',
        'Created subject-based test-series flows with authenticated access and performance reporting.',
        'Developed an admin dashboard for user statistics, user activity, test history, and news/content management.',
        'Implemented secure API authentication and connected cloud-based media storage and payment-ready backend services.'
      ],
      decisions: [
        { title: 'Role-scoped access & auth', detail: 'Protected student test series, results, and dedicated admin content management routes using JWT authentication.' },
        { title: 'State, media & payments', detail: 'Managed test and progress state with Redux Toolkit alongside Cloudinary media delivery and Stripe payment integration.' },
      ],
      technologies: ['React', 'React Router', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Stripe'],
      started: '2025',
      completed: '2026',
    }
  ]
};
