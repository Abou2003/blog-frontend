import { Link } from 'react-router-dom'
import { Globe, Lock } from 'lucide-react'
import Avatar from './Avatar'

export default function ArticleCard({ article, showAuthor = true, actions }) {
  const isPublic = article.visibility === 'PUBLIC'
  const date = new Date(article.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <article className="fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        {showAuthor ? (
          <div className="flex items-center gap-3">
                <Avatar name={article.authorFullName} seed={article.authorUsername} />            
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">{article.authorFullName}</p>
              <p className="text-xs text-slate-500">@{article.authorUsername} · {date}</p>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500">{date}</p>
        )}
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
            isPublic ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {isPublic ? <Globe size={12} /> : <Lock size={12} />}
          {isPublic ? 'Public' : 'Privé'}
        </span>
      </div>

      <h2 className="mt-4 text-lg font-bold text-slate-900">
        <Link to={`/articles/${article.id}`} className="transition hover:text-indigo-600">{article.title}</Link>
      </h2>
      <p className="mt-2 line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{article.content}</p>

      <div className="mt-4 flex items-center gap-2">
        <Link to={`/articles/${article.id}`} className="text-sm font-semibold text-indigo-600 hover:underline">
          Lire la suite →
        </Link>
        {actions && <div className="ml-auto flex gap-2">{actions}</div>}
      </div>
    </article>
  )
}