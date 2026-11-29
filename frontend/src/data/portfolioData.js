import portfolioImage from '../assets/images/portfolio.png';
import ecommerceImage from '../assets/images/ecommerce.png';
import fitnessImage from '../assets/images/fitness.png';
import chatImage from '../assets/images/chatapp.png';
import expenseImage from '../assets/images/expense.png';
import musicImage from '../assets/images/musicplayer.png';
import instagramLogo from '../assets/images/instagram.png';
import linkedInLogo from '../assets/images/linkedIn.png';
import gmailLogo from '../assets/images/gmail.png';
import githubWhiteLogo from '../assets/images/github-white.png';
import resume from '../assets/resume.pdf';
import algoArenaEventImage from '../assets/project_1_eventplatform/DSC_3497.JPG';
import algoArenaQuizImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-07-19.png';
import algoArenaLaunchImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-14-46.png';
import algoArenaDsaImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-15-04.png';
import algoArenaArchitecture from '../assets/project_1_eventplatform/algo-arena-architecture.svg';
import algoArenaEventImageTwo from '../assets/project_1_eventplatform/DSC_3521.JPG';
import algoArenaHomeImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 20-59-07.png';
import algoArenaQuizRoundImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-09-37.png';
import algoArenaQuizQuestionImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-10-01.png';
import algoArenaQuizSubmitImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-10-07.png';
import algoArenaContestOverviewImage from '../assets/project_1_eventplatform/Screenshot From 2026-11-29 21-13-38.png';
import algoArenaDsaLoginImage from '../assets/project_1_eventplatform/Screenshot from 2026-09-21 22-04-14.png';
import algoArenaDsaRunImage from '../assets/project_1_eventplatform/Screenshot from 2026-09-21 22-07-04.png';
import testExamHomeImage from '../assets/textbook_project2/1.png';
import testExamUpdatesImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-07-11.png';
import testExamProgressImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-07-16.png';
import testExamSeriesImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-12-02.png';
import testExamResultsImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-12-10.png';
import testExamProfileImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-12-39.png';
import testExamAdminUsersImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-16-33.png';
import testExamAdminNewsImage from '../assets/textbook_project2/Screenshot from 2026-04-06 23-16-37.png';
import algoArenaMain from '../assets/project_1_eventplatform/main.png'
import textbook from '../assets/textbook_project2/textbook.png'
const devicon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const conceptIcon = (name) => `https://api.iconify.design/mdi:${name}.svg?color=%23f5f5f5`;

// Edit this file to update the portfolio. It replaces the former API/database data.
export const portfolioData = {
  contact: {
    location: 'Kukatpally, Hyderabad',
    email: 'vikasgudii@gmail.com',
  },
  resume,
  socialMedia: [
    { name: 'Instagram', logo: instagramLogo, link: 'https://www.instagram.com/vikas_gudi' },
    { name: 'LinkedIn', logo: linkedInLogo, link: 'https://www.linkedin.com/in/vikas-gudi' },
    { name: 'Email', logo: gmailLogo, link: 'mailto:vikasgudii@gmail.com' },
    { name: 'GitHub', logo: githubWhiteLogo, link: 'https://github.com/Gudi-Vikas' },
  ],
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
    { id: 'rest', category: 'Databases & Backend', name: 'REST APIs', image: conceptIcon('api'), link: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
    { id: 'jwt', category: 'Databases & Backend', name: 'JWT', image: conceptIcon('shield-key-outline'), link: 'https://jwt.io/' },
    { id: 'rbac', category: 'Databases & Backend', name: 'RBAC', image: conceptIcon('shield-account-outline'), link: 'https://en.wikipedia.org/wiki/Role-based_access_control' },
    { id: 'rls', category: 'Databases & Backend', name: 'Row-Level Security', image: conceptIcon('database-lock-outline'), link: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html' },

    { id: 'docker', category: 'Tools & Technologies', name: 'Docker', image: devicon('docker'), link: 'https://www.docker.com/' },
    { id: 'redis', category: 'Tools & Technologies', name: 'Redis', image: devicon('redis'), link: 'https://redis.io/' },
    { id: 'bullmq', category: 'Tools & Technologies', name: 'BullMQ', image: conceptIcon('format-list-bulleted-square'), link: 'https://docs.bullmq.io/' },
    { id: 'git', category: 'Tools & Technologies', name: 'Git', image: devicon('git'), link: 'https://git-scm.com/' },
    { id: 'razorpay', category: 'Tools & Technologies', name: 'Razorpay Route', image: 'https://cdn.simpleicons.org/razorpay', link: 'https://razorpay.com/docs/route/' },
    { id: 'webhooks', category: 'Tools & Technologies', name: 'Webhooks', image: conceptIcon('webhook'), link: 'https://developer.mozilla.org/en-US/docs/Web/API/Webhooks' },

    { id: 'dsa', category: 'Core Concepts', name: 'Data Structures & Algorithms', image: conceptIcon('graph-outline'), link: 'https://en.wikipedia.org/wiki/Data_structure' },
    { id: 'networks', category: 'Core Concepts', name: 'Computer Networks', image: conceptIcon('network-outline'), link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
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
        'Ran the production experience for around 200 participants, with a PIN-protected quiz flow, timed rounds, and hidden-test code evaluation.',
        'Improved the registration experience and drove participation from roughly 60 to around 200 through sponsor outreach, promotional videos, refreshments, and event marketing.',
        'Owned end-to-end delivery: event branding, sponsor collaboration, technical infrastructure, participant experience, and on-ground execution.'
        ,'Repo will be provided on request.'
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'MinIO'],
      started: '2026',
      completed: 'Algo Arena 2026',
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
      technologies: ['React', 'React Router', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Stripe'],
      started: '2025',
      completed: '2026',
    }
  ]
};
