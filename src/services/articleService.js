import { articles, plainText } from '../data/content'

// Articles are bundled at build time (see src/data/content.js); the async API
// is kept so pages and hooks stay unchanged.
const published = () => articles.filter((item) => !item.isDraft)

export const articleService = {
  async getAll() { return published() },
  async getPublished() { return published() },
  async getById(id) { return published().find((item) => item.id === id) ?? null },
  async getBySlug(slug) { return published().find((item) => item.slug === slug) ?? null },
  async getByCategory(categorySlug) { return published().filter((item) => item.category?.slug === categorySlug) },
  async getByArchive(year, month) {
    const prefix = `${year}-${String(month).padStart(2, '0')}`
    return published().filter((item) => item.date.startsWith(prefix))
  },
  async search(query) {
    const needle = query.trim().toLowerCase()
    if (!needle) return []
    return published().filter((item) =>
      [item.title, item.excerpt, item.author, item.category?.name, plainText(item.contentHtml)]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(needle)
    )
  },
}
