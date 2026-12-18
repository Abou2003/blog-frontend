import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Newspaper } from 'lucide-react'
import { getFeed } from '../services/articleService'
import { getErrorMessage } from '../api/axios'
import { useAuth } from '../context/AuthContext'
import ArticleCard from '../components/ArticleCard'
import ArticleSkeleton from '../components/ArticleSkeleton'
import EmptyState from '../components/EmptyState'

export default function Dashboard() {
  const { user } = useAuth()
  const [articles, setArticles] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFeed()
      .then(setArticles)
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  const firstName = user?.fullName?.split(' ')[0] || user?.username

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-brand-700 p-8 text-white">
        <h1 className="text-2xl font-bold sm:text-3xl">Bonjour {firstName}</h1>
        <p className="mt-2 max-w-md text-sm text-brand-100">
          Voici les derniers articles de vos amis et les vôtres.
        </p>
        <Link
          to="/articles"
          className="mt-5 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-700 no-underline transition hover:bg-brand-50"
        >
          Écrire un article
        </Link>
      </section>

      {error && <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      {loading ? (
        <div className="space-y-4"><ArticleSkeleton /><ArticleSkeleton /></div>
      ) : articles.length === 0 ? (
        <EmptyState
          icon={Newspaper}
          title="Rien à lire pour l'instant"
          text="Publiez un article ou ajoutez des amis pour remplir votre fil."
        >
          <Link to="/friends" className="btn-primary no-underline">Trouver des amis</Link>
        </EmptyState>
      ) : (
        <div className="space-y-4">
          {articles.map(a => <ArticleCard key={a.id} article={a} />)}
        </div>
      )}
    </div>
  )
}