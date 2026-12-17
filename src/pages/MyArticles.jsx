import { useEffect, useState } from "react";
import ArticleForm from "../components/ArticleForm";
import { createArticle, deleteArticle, getMyArticles, updateArticle } from "../services/articleService";
import { getErrorMessage } from "../api/axios";

export default function MyArticles() {
    const [articles, setArticles] = useState([]);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMyArticles()
            .then(setArticles)
            .catch(err => setError(getErrorMessage(err)))
            .finally(() => setLoading(false))
    }, [])

    async function handleCreate(data) {
        try {
            await createArticle(data)
            setArticles(await getMyArticles())
            setError('')
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    async function handleUpdate(data) {
        try {
            await updateArticle(editing.id, data)
            setArticles(await getMyArticles())
            setEditing(null)
            setError('')
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    async function handleDelete(id) {
        if (!window.confirm('Supprimer cet article ?')) return
        try {
            await deleteArticle(id)
            setArticles(prev => prev.filter(a => a.id !== id))
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900">Mes articles</h1>
            {error && <p className="text-sm text-red-600">{error}</p>}

            {!editing && <ArticleForm onSubmit={handleCreate} />}

            {loading ? (
                <p>Chargement...</p>
            ) : articles.length === 0 ? (
                <p className="text-gray-500">Aucun article pour le moment.</p>
            ) : (
                <ul className="space-y-4">
                    {articles.map(a => (
                        <li key={a.id} className="rounded-lg border border-gray-200 bg-white p-4">
                            {editing?.id === a.id ? (
                                <ArticleForm
                                    initial={editing}
                                    onSubmit={handleUpdate}
                                    onCancel={() => setEditing(null)}
                                />
                            ) : (
                                <>
                                    <div className="flex items-start justify-between gap-4">
                                        <h2 className="font-semibold text-gray-900">{a.title}</h2>
                                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                                            {a.visibility === 'PUBLIC' ? 'Public' : 'Privé'}
                                        </span>
                                    </div>
                                    <p className="mt-2 whitespace-pre-line text-sm text-gray-700">{a.content}</p>
                                    <div className="mt-3 flex gap-2">
                                        <button onClick={() => setEditing(a)} className="btn-secondary">
                                            Modifier
                                        </button>
                                        <button onClick={() => handleDelete(a.id)} className="btn-secondary">
                                            Supprimer
                                        </button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}