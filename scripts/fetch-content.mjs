// Downloads published articles and categories from the Sapient admin dashboard's
// public feed into src/data/generated/content.json. Runs before every dev/build.
//
//   node scripts/fetch-content.mjs                fail if the feed cannot be read (builds/deploys)
//   node scripts/fetch-content.mjs --allow-stale  keep the last download if offline (local dev)

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const FEED = (process.env.CONTENT_FEED_URL || 'https://sapientconsultant.in/api/public/shariah-investments').replace(/\/+$/, '')
const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const outFile = path.join(root, 'src/data/generated/content.json')
const allowStale = process.argv.includes('--allow-stale')

async function getItems(name) {
  const res = await fetch(`${FEED}/${name}/`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) })
  if (!res.ok) throw new Error(`${FEED}/${name}/ returned HTTP ${res.status}`)
  const body = await res.json()
  if (!Array.isArray(body?.items)) throw new Error(`${FEED}/${name}/ did not return { items: [...] }`)
  return body.items
}

function validate(articles, categories) {
  for (const c of categories) {
    if (typeof c.slug !== 'string' || typeof c.name !== 'string') throw new Error('A category is missing its slug or name.')
  }
  for (const a of articles) {
    for (const field of ['id', 'slug', 'title', 'excerpt', 'author', 'date', 'readingTime', 'contentHtml']) {
      if (typeof a[field] !== 'string') throw new Error(`Article ${a.slug ?? a.id ?? '?'} is missing "${field}".`)
    }
    if (typeof a.category?.slug !== 'string') throw new Error(`Article ${a.slug} has no category.`)
  }
}

try {
  const [articles, categories] = await Promise.all([getItems('articles'), getItems('categories')])
  validate(articles, categories)
  await fs.mkdir(path.dirname(outFile), { recursive: true })
  await fs.writeFile(outFile, JSON.stringify({ fetchedAt: new Date().toISOString(), articles, categories }, null, 2))
  console.log(`[content] ${articles.length} articles, ${categories.length} categories from ${FEED}`)
} catch (error) {
  if (!allowStale) {
    console.error(`[content] Could not load content: ${error.message}`)
    process.exit(1)
  }
  const exists = await fs.access(outFile).then(() => true, () => false)
  if (!exists) {
    await fs.mkdir(path.dirname(outFile), { recursive: true })
    await fs.writeFile(outFile, JSON.stringify({ fetchedAt: null, articles: [], categories: [] }, null, 2))
  }
  console.warn(`[content] ${error.message} — using ${exists ? 'the last downloaded' : 'empty'} content.`)
}
