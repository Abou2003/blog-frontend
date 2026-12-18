import { useEffect, useRef, useState } from 'react'
import { addComment, deleteComment, getComments } from '../services/commentService'
import { getErrorMessage } from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Comments({ articleId }) {
  const { user } = useAuth()
  const contentRef = useRef()
  const [comments, setComments] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getComments(articleId)
      .then(setComments)
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [articleId])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const content = contentRef.current.value.trim()
    if (!content) return
    try {
      const created = await addComment(articleId, content)
      setComments(prev => [...prev, created])
      setError('')
      form.reset()
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Supprimer ce commentaire ?')) return
    try {
      await deleteComment(id)
      setComments(prev => prev.filter(c => c.id !== id))
      setError('')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-medium text-gray-900">Commentaires ({comments.length})</h2>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          ref={contentRef}
          required
          rows={3}
          placeholder="Écrire un commentaire..."
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
        <button type="submit" className="btn-primary">Commenter</button>
      </form>

      {loading ? (
        <p>Chargement...</p>
      ) : comments.length === 0 ? (
        <p className="text-sm text-gray-500">Aucun commentaire pour le moment.</p>
      ) : (
        <ul className="space-y-3">
          {comments.map(c => (
            <li key={c.id} className="rounded-lg border border-gray-200 bg-white p-3">
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs text-gray-500">
                  <span className="font-medium text-gray-900">{c.authorFullName}</span> (@{c.authorUsername}) ·{' '}
                  {new Date(c.createdAt).toLocaleDateString('fr-FR')}
                </p>
                {c.authorUsername === user?.username && (
                  <button onClick={() => handleDelete(c.id)} className="text-xs text-red-600 hover:underline">
                    Supprimer
                  </button>
                )}
              </div>
              <p className="mt-1 whitespace-pre-line text-sm text-gray-700">{c.content}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}