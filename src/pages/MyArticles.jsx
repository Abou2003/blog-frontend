import { useEffect, useState } from "react";
import ArticleForm from "../components/ArticleForm";
import { createArticle, deleteArticle, getMyArticles, updateArticle } from "../services/articleService";
import { getErrorMessage } from "../api/axios";
import { Link } from "react-router-dom";
import { Pencil, Trash2, FileText } from 'lucide-react'
import ArticleCard from '../components/ArticleCard'
import ArticleSkeleton from '../components/ArticleSkeleton'
import EmptyState from '../components/EmptyState'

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
    <div className="space-y-4"><ArticleSkeleton /><ArticleSkeleton /></div>
) : articles.length === 0 ? (
    <EmptyState icon={FileText} title="Aucun article pour le moment"
        text="Écrivez votre premier article avec le formulaire ci-dessus." />
) : (
    <ul className="space-y-4">
        {articles.map(a =>
            editing?.id === a.id ? (
                <li key={a.id}>
                    <ArticleForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />
                </li>
            ) : (
                <li key={a.id}>
                    <ArticleCard
                        article={a}
                        showAuthor={false}
                        actions={
                            <>
                                <button onClick={() => setEditing(a)} className="btn-secondary">
                                    <Pencil size={14} /> Modifier
                                </button>
                                <button onClick={() => handleDelete(a.id)} className="btn-secondary text-rose-600">
                                    <Trash2 size={14} /> Supprimer
                                </button>
                            </>
                        }
                    />
                </li>
            )
        )}
    </ul>
)}
        </div>
    )
}