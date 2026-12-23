import { categories } from '../data/content'
import { articleService } from './articleService'

export const categoryService = {
  async getAll() { return categories },
  async getBySlug(slug) { return categories.find((item) => item.slug === slug) ?? null },
  async getWithCounts() {
    const articles = await articleService.getPublished()
    return categories.map((category) => ({
      ...category,
      count: articles.filter((article) => article.category?.slug === category.slug).length,
    }))
  },
}
