import { Link } from 'react-router-dom'

/** Categories as an index page: name, dotted leader, article count. */
export function CategoryIndex({ categories, descriptions = true }) {
  return (
    <ol className="category-index">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link to={`/category/${category.slug}`} className="category-index__line" data-track="category-index">
            <span className="category-index__name">{category.name}</span>
            <span className="category-index__leader" aria-hidden="true" />
            <span className="category-index__count">
              {category.count ?? 0}<span className="sr-only"> {category.count === 1 ? 'article' : 'articles'}</span>
            </span>
          </Link>
          {descriptions && category.description && <p>{category.description}</p>}
        </li>
      ))}
    </ol>
  )
}
