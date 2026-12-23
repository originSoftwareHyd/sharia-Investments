import { articles } from '../data/content'

// Entries are numbered in publication order (No. 1 = oldest), like lines in a passbook.
const oldestFirst = [...articles].sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt))
const numberById = new Map(oldestFirst.map((article, index) => [article.id, index + 1]))
const width = String(oldestFirst.length).length < 2 ? 2 : String(oldestFirst.length).length

export const entryNumber = (article) => String(numberById.get(article.id) ?? 0).padStart(width, '0')

/** Previous (older) and next (newer) entries around an article. */
export function neighbours(article) {
  const index = oldestFirst.findIndex((item) => item.id === article.id)
  return { older: oldestFirst[index - 1] ?? null, newer: oldestFirst[index + 1] ?? null }
}

export const firstEntryDate = oldestFirst[0]?.date ?? null

/** Categories with their published-article counts. */
export const withCounts = (categories) =>
  categories.map((category) => ({
    ...category,
    count: articles.filter((article) => article.category?.slug === category.slug).length,
  }))
