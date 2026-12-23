import { useCallback, useEffect, useState } from 'react'
import { articleService } from '../services/articleService'

export function useArticles({ categorySlug, archive, query } = {}) {
  // Depend on the archive's values, not the object — callers pass a new object every render
  const year = archive?.year
  const month = archive?.month
  const [articles, setArticles] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setStatus('loading')
    setError(null)
    try {
      let result
      if (query) result = await articleService.search(query)
      else if (categorySlug) result = await articleService.getByCategory(categorySlug)
      else if (year && month) result = await articleService.getByArchive(year, month)
      else result = await articleService.getPublished()
      setArticles(result)
      setStatus('success')
    } catch (cause) {
      setError(cause)
      setStatus('error')
    }
  }, [year, month, categorySlug, query])

  useEffect(() => { load() }, [load])

  return { articles, status, error, reload: load }
}
