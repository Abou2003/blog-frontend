import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getArticle } from '../services/articleService'
import { getErrorMessage } from '../api/axios'
import Comments from '../components/Comments'


export default function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArticle(id)
      .then(setArticle)
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Chargement...</p>
  if (error) return <p className="text-sm text-red-600">{error}</p>
  if (!article) return null

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">← Retour</Link>

      <article className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-semibold text-gray-900">{article.title}</h1>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
            {article.visibility === 'PUBLIC' ? 'Public' : 'Privé'}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500">
          {article.authorFullName} (@{article.authorUsername}) · {new Date(article.createdAt).toLocaleDateString('fr-FR')}
        </p>
        <p className="mt-4 whitespace-pre-line text-gray-700">{article.content}</p>
      </article>

      <Comments articleId={id} />
    </div>
  )
}