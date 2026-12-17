import { useEffect, useState } from 'react'
import { getFeed, getMyArticles } from '../services/articleService'
import { getErrorMessage } from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [articles, setArticles] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getMyArticles(), getFeed()])
      .then(([mine, feed]) => {
        const others = feed.filter(f => !mine.some(m => m.id === f.id))
        const all = [...mine, ...others]
        all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setArticles(all)
      })
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Tableau de bord</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p>Chargement...</p>
      ) : articles.length === 0 ? (
        <p className="text-gray-500">Aucun article à afficher.</p>
      ) : (
        <ul className="space-y-4">
          {articles.map(a => (
            <li key={a.id} className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-semibold text-gray-900">{a.title}</h2>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {a.visibility === 'PUBLIC' ? 'Public' : 'Privé'}
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                {a.authorFullName ?? user?.fullName} · {new Date(a.createdAt).toLocaleDateString('fr-FR')}
              </p>
              <p className="mt-2 whitespace-pre-line text-sm text-gray-700">{a.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}