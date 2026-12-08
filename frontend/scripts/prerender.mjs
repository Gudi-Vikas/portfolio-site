import fs from 'node:fs';
import path from 'node:path';
import {
  buildStructuredData,
  getRouteMeta,
  PERSON_PROFILE,
  PROJECT_SUMMARIES,
  ROUTE_SEO,
  SITE_URL,
} from '../src/seo/seoConfig.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderNavHtml() {
  const links = [
    ['/', 'Home'],
    ['/skills', 'Skills'],
    ['/projects', 'Projects'],
    ['/experience', 'Experience'],
    ['/about', 'About'],
    ['/contact', 'Contact'],
  ];

  return `<header><nav aria-label="Primary navigation">${links
    .map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`)
    .join(' ')}</nav></header>`;
}

function renderFooterHtml() {
  return `<footer><p>Designed &amp; Developed by ${escapeHtml(PERSON_PROFILE.name)} · <a href="${escapeHtml(
    PERSON_PROFILE.github
  )}">GitHub</a> · <a href="${escapeHtml(
    PERSON_PROFILE.linkedin
  )}">LinkedIn</a> · <a href="${escapeHtml(PERSON_PROFILE.leetcode)}">LeetCode</a></p></footer>`;
}

function renderRouteBody(routePath) {
  const header = renderNavHtml();
  const footer = renderFooterHtml();

  if (routePath === '/') {
    return `${header}<main>
      <h1>${escapeHtml(PERSON_PROFILE.name)}</h1>
      <h2>${escapeHtml(PERSON_PROFILE.jobTitle)}</h2>
      <p>${escapeHtml(PERSON_PROFILE.description)}</p>
      <p>Location: ${escapeHtml(PERSON_PROFILE.location)} · ${escapeHtml(PERSON_PROFILE.university)}</p>
      <section aria-label="Highlights">
        <ul>
          <li>~200 live event participants at Algo Arena 2026 with 0 reported platform errors</li>
          <li>14 RLS-protected tenant tables in Ultrakey Invoice SaaS Platform</li>
          <li>268+ LeetCode problems solved (123 Easy, 133 Medium, 12 Hard)</li>
          <li>Technical Associate &amp; Algo Arena Event Lead at ${escapeHtml(PERSON_PROFILE.organization)}</li>
        </ul>
      </section>
      <section aria-label="Featured Projects">
        <h2>Featured Projects</h2>
        ${PROJECT_SUMMARIES.map(
          (project) => `<article>
            <h3>${escapeHtml(project.name)}</h3>
            <p>${escapeHtml(project.description)}</p>
            <p>Technologies: ${escapeHtml(project.technologies.join(', '))}</p>
            <a href="${escapeHtml(project.url)}">Visit ${escapeHtml(project.name)}</a>
          </article>`
        ).join('\n')}
      </section>
      <section aria-label="Core Technologies">
        <h2>Core Technologies</h2>
        <p>${escapeHtml(PERSON_PROFILE.skills.join(', '))}</p>
      </section>
    </main>${footer}`;
  }

  if (routePath === '/about') {
    return `${header}<main>
      <h1>About ${escapeHtml(PERSON_PROFILE.name)}</h1>
      <p>${escapeHtml(PERSON_PROFILE.description)}</p>
      <section>
        <h2>Education</h2>
        <ul>
          <li><strong>B.Tech, Computer Science and Engineering</strong> — Uttaranchal University, Dehradun (2024 - 2028) · 88.00% aggregate</li>
          <li><strong>Senior Secondary (Class XII)</strong> — Narayana Group of Institutions (2024) · 96.10%</li>
          <li><strong>Secondary (Class X)</strong> — Narayana E Techno School, Hyderabad (2022) · 98.00%</li>
        </ul>
      </section>
      <section>
        <h2>Problem Solving · LeetCode</h2>
        <p>268+ problems solved (123 Easy · 133 Medium · 12 Hard) · 193 active days · 103-day max streak.</p>
        <a href="${escapeHtml(PERSON_PROFILE.leetcode)}">LeetCode Profile</a>
      </section>
    </main>${footer}`;
  }

  if (routePath === '/projects') {
    return `${header}<main>
      <h1>Projects by ${escapeHtml(PERSON_PROFILE.name)}</h1>
      <p>Production-oriented full-stack systems built around secure data boundaries, asynchronous workflows, and real users.</p>
      ${PROJECT_SUMMARIES.map(
        (project) => `<article>
          <h2>${escapeHtml(project.name)}</h2>
          <p>Role: ${escapeHtml(project.role)} (${escapeHtml(project.started)} - ${escapeHtml(project.completed)})</p>
          <p>${escapeHtml(project.description)}</p>
          <p>Technologies: ${escapeHtml(project.technologies.join(', '))}</p>
          <a href="${escapeHtml(project.url)}">${escapeHtml(project.name)}</a>
        </article>`
      ).join('\n')}
    </main>${footer}`;
  }

  if (routePath === '/skills') {
    return `${header}<main>
      <h1>Technical Skills — ${escapeHtml(PERSON_PROFILE.name)}</h1>
      <p>Languages, frameworks, databases, infrastructure tools, and computer science fundamentals.</p>
      <ul>
        ${PERSON_PROFILE.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join('')}
      </ul>
    </main>${footer}`;
  }

  if (routePath === '/experience') {
    return `${header}<main>
      <h1>Technical Associate &amp; Algo Arena Event Lead</h1>
      <p>${escapeHtml(PERSON_PROFILE.organization)} · Feb 2025 - Present</p>
      <p>Led the technical and on-ground delivery of Algo Arena, combining full-stack development with participant operations, volunteer coordination, sponsor outreach, and live event execution for around 200 participants with zero reported platform errors.</p>
      <a href="https://algoarena.uucsc.in">Explore Algo Arena</a>
    </main>${footer}`;
  }

  return `${header}<main>
    <h1>Contact ${escapeHtml(PERSON_PROFILE.name)}</h1>
    <p>Location: ${escapeHtml(PERSON_PROFILE.location)}</p>
    <p>Email: <a href="mailto:${escapeHtml(PERSON_PROFILE.email)}">${escapeHtml(PERSON_PROFILE.email)}</a></p>
    <p>Connect on <a href="${escapeHtml(PERSON_PROFILE.linkedin)}">LinkedIn</a>, <a href="${escapeHtml(PERSON_PROFILE.github)}">GitHub</a>, or <a href="${escapeHtml(PERSON_PROFILE.leetcode)}">LeetCode</a>.</p>
  </main>${footer}`;
}

function injectRouteSeo(templateHtml, routePath) {
  const meta = getRouteMeta(routePath);
  const structuredData = JSON.stringify(buildStructuredData(routePath));
  const safeTitle = escapeHtml(meta.title);
  const safeDescription = escapeHtml(meta.description);
  const safeKeywords = escapeHtml(meta.keywords);
  const safeCanonical = escapeHtml(meta.canonical);

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDescription}" />`
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/>/,
    `<meta name="keywords" content="${safeKeywords}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDescription}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescription}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json" id="seo-structured-data">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="seo-structured-data">${structuredData}</script>`
  );
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${renderRouteBody(routePath)}</div>`
  );

  return html;
}

function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.entries(ROUTE_SEO)
    .map(([routePath, config]) => {
      const loc = routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${config.changefreq}</changefreq>
    <priority>${config.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function prerenderDist(distDir) {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Expected build output at ${indexHtmlPath}`);
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  Object.keys(ROUTE_SEO).forEach((routePath) => {
    const outHtml = injectRouteSeo(templateHtml, routePath);
    const outFile =
      routePath === '/'
        ? indexHtmlPath
        : path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
    fs.writeFileSync(outFile, outHtml, 'utf8');
  });

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isDirectExecution) {
  prerenderDist(path.resolve(process.cwd(), 'dist'));
}
