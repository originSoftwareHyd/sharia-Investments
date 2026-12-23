// Articles and categories published from the Sapient admin dashboard.
// `npm run fetch-content` (run automatically before dev and build) downloads them
// from the dashboard's public feed into ./generated/content.json, so every page
// is built from the latest published posts.
import content from './generated/content.json'

const byDateDesc = (a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)

export const categories = content.categories

export const articles = [...content.articles].sort(byDateDesc)

// The feed leaves related articles empty; suggest others from the same category
for (const article of articles) {
  if (article.relatedArticleIds?.length) continue
  article.relatedArticleIds = articles
    .filter((other) => other.id !== article.id && other.category?.slug === article.category?.slug)
    .slice(0, 3)
    .map((other) => other.id)
}

export const plainText = (html = '') => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Year/month periods that have published articles, newest first. */
export const archivePeriods = Object.values(
  articles.reduce((periods, article) => {
    const [year, month] = article.date.split('-').map(Number)
    const key = `${year}-${month}`
    periods[key] ??= { year, month, label: `${MONTHS[month - 1]} ${year}`, count: 0 }
    periods[key].count += 1
    return periods
  }, {})
)
