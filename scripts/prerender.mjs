// Runs after `vite build`. Writes a complete HTML file for every route so search
// engines and link previews (WhatsApp, LinkedIn, X) see real titles, descriptions,
// images and article text — not an empty <div id="root">. React then takes over
// in the browser as usual. Also writes sitemap.xml, robots.txt, 404.html and the
// Hostinger (Apache) .htaccess with redirects from the old WordPress URLs.

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = 'https://shariahinvestments.in'
const SITE_NAME = 'Shariah Investments'
const DEFAULT_DESCRIPTION = 'Articles on Islamic finance, halal investing and financial wellbeing — Shariah Investments.'

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = path.join(root, 'dist')
const { articles, categories } = JSON.parse(await fs.readFile(path.join(root, 'src/data/generated/content.json'), 'utf8'))
const { redirects } = JSON.parse(await fs.readFile(path.join(root, 'scripts/redirects.json'), 'utf8'))
const shell = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const url = (p) => `${SITE}${p === '/' ? '/' : `${p.replace(/\/$/, '')}/`}`
const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date))
const listHtml = (items) =>
  `<ul>${items.map((a) => `<li><a href="/articles/${esc(a.slug)}/">${esc(a.title)}</a> — ${esc(a.excerpt)}</li>`).join('')}</ul>`

function page({ path: p, title, description = DEFAULT_DESCRIPTION, image, type = 'website', body = '', jsonLd = [], noindex = false, extraMeta = '' }) {
  const fullTitle = p === '/' ? `${SITE_NAME} | Halal Investing Education` : `${title} | ${SITE_NAME}`
  const head = [
    `<title>${esc(fullTitle)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url(p)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${esc(title || SITE_NAME)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url(p)}" />`,
    image ? `<meta property="og:image" content="${esc(image)}" />` : '',
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
    extraMeta,
    ...jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ].filter(Boolean).join('\n    ')

  return shell
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace('</head>', `    ${head}\n  </head>`)
    // Visible content for crawlers and no-JS readers; React replaces it on load
    .replace('<div id="root"></div>', `<div id="root"><main class="prerendered">${body}</main></div>`)
}

async function write(p, html) {
  const dir = path.join(dist, p)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(dir, 'index.html'), html)
}

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })),
})

const routes = []
const add = (opts) => routes.push(opts)

add({
  path: '/',
  title: SITE_NAME,
  jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: url('/') }],
  body: `<h1>${SITE_NAME}</h1><p>${esc(DEFAULT_DESCRIPTION)}</p><h2>Latest articles</h2>${listHtml(sorted.slice(0, 10))}`,
})
add({ path: '/articles', title: 'Articles', description: 'All Shariah Investments articles on Islamic finance, halal investing and financial wellbeing.', body: `<h1>Articles</h1>${listHtml(sorted)}` })
add({
  path: '/categories',
  title: 'Categories',
  description: 'Browse Shariah Investments articles by topic.',
  body: `<h1>Categories</h1><ul>${categories.map((c) => `<li><a href="/category/${esc(c.slug)}/">${esc(c.name)}</a> — ${esc(c.description)}</li>`).join('')}</ul>`,
})
add({ path: '/about', title: 'About', description: 'About Shariah Investments.', body: `<h1>About ${SITE_NAME}</h1>` })
add({ path: '/contact', title: 'Contact', description: 'Get in touch with Shariah Investments.', body: '<h1>Contact</h1>' })
add({ path: '/search', title: 'Search', noindex: true, body: '<h1>Search</h1>' })

for (const c of categories) {
  const items = sorted.filter((a) => a.category?.slug === c.slug)
  add({
    path: `/category/${c.slug}`,
    title: c.name,
    description: c.description || `${c.name} articles from Shariah Investments.`,
    jsonLd: [breadcrumb([['Home', '/'], ['Categories', '/categories'], [c.name, `/category/${c.slug}`]])],
    body: `<h1>${esc(c.name)}</h1><p>${esc(c.description)}</p>${listHtml(items)}`,
  })
}

const periods = new Map()
for (const a of sorted) {
  const [y, m] = a.date.split('-').map(Number)
  const key = `${y}/${m}`
  if (!periods.has(key)) periods.set(key, { y, m, items: [] })
  periods.get(key).items.push(a)
}
add({
  path: '/archives',
  title: 'Archives',
  description: 'Shariah Investments articles by month.',
  body: `<h1>Archives</h1><ul>${[...periods.values()].map(({ y, m, items }) => `<li><a href="/archives/${y}/${m}/">${MONTHS[m - 1]} ${y}</a> (${items.length})</li>`).join('')}</ul>`,
})
for (const { y, m, items } of periods.values()) {
  add({ path: `/archives/${y}/${m}`, title: `${MONTHS[m - 1]} ${y}`, description: `Shariah Investments articles from ${MONTHS[m - 1]} ${y}.`, body: `<h1>${MONTHS[m - 1]} ${y}</h1>${listHtml(items)}` })
}

for (const a of sorted) {
  const p = `/articles/${a.slug}`
  add({
    path: p,
    title: a.title,
    description: a.excerpt,
    image: a.image?.src,
    type: 'article',
    extraMeta: [
      `<meta property="article:published_time" content="${esc(a.date)}" />`,
      `<meta property="article:modified_time" content="${esc(a.updatedAt)}" />`,
      `<meta property="article:section" content="${esc(a.category.name)}" />`,
      `<meta name="author" content="${esc(a.author)}" />`,
    ].join('\n    '),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.excerpt,
        image: a.image?.src || undefined,
        datePublished: a.date,
        dateModified: a.updatedAt,
        author: { '@type': 'Person', name: a.author },
        publisher: { '@type': 'Organization', name: SITE_NAME, url: url('/') },
        mainEntityOfPage: url(p),
        articleSection: a.category.name,
      },
      breadcrumb([['Home', '/'], ['Articles', '/articles'], [a.category.name, `/category/${a.category.slug}`], [a.title, p]]),
    ],
    body: `<article><p><a href="/category/${esc(a.category.slug)}/">${esc(a.category.name)}</a></p><h1>${esc(a.title)}</h1><p>${esc(a.excerpt)}</p><p>By ${esc(a.author)} · ${esc(a.date)} · ${esc(a.readingTime)}</p>${a.contentHtml}</article>`,
  })
}

for (const r of routes) await write(r.path, page(r))

// 404 page: the app shell (React shows "Page not found"), served with a real 404 status by .htaccess
await fs.writeFile(path.join(dist, '404.html'), page({ path: '/404', title: 'Page not found', noindex: true, body: '<h1>Page not found</h1>' }))

const indexable = routes.filter((r) => !r.noindex)
const lastmod = (r) => {
  const a = sorted.find((item) => `/articles/${item.slug}` === r.path)
  return a ? a.updatedAt.slice(0, 10) : new Date().toISOString().slice(0, 10)
}
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((r) => `  <url><loc>${url(r.path)}</loc><lastmod>${lastmod(r)}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
)
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

// Apache config for Hostinger: old WordPress URLs, trailing slashes, real 404s, caching
const htaccess = `# Generated by scripts/prerender.mjs — do not edit on the server.
Options -MultiViews -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On

# Always use https://shariahinvestments.in (no www)
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://shariahinvestments.in%{REQUEST_URI} [R=301,L]

# Old WordPress URLs
${redirects.map((r) => `RewriteRule ^${r.from.replace(/^\/|\/$/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?$ ${r.to} [R=301,L]`).join('\n')}
RewriteRule ^([0-9]{4})/0?([0-9]{1,2})/?$ /archives/$1/$2/ [R=301,L]
RewriteRule ^(feed|comments/feed)/?$ /articles/ [R=301,L]
RewriteRule ^(wp-admin|wp-login\\.php|wp-json|xmlrpc\\.php)(/.*)?$ - [G,L]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <If "%{REQUEST_URI} =~ m#^/assets/#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>
</IfModule>
`
await fs.writeFile(path.join(dist, '.htaccess'), htaccess)

console.log(`[prerender] ${routes.length} pages, sitemap with ${indexable.length} URLs, ${redirects.length} redirects`)
