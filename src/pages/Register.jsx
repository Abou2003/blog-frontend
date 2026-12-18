import React, { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../api/axios'
import AuthLayout from '../components/AuthLayout'

export default function Register() {
    const { register, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const fullNameRef = useRef(null)
    const usernameRef = useRef(null)
    const passwordRef = useRef(null)
    const confirmRef = useRef(null)

    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        fullNameRef.current?.focus()
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const fullName = fullNameRef.current.value.trim()
        const username = usernameRef.current.value.trim()
        const password = passwordRef.current.value
        const confirm = confirmRef.current.value

        if (!username || !password || !fullName) {
            setError('Veuillez remplir tous les champs.')
            return
        }
        if (username.length < 3 || username.length > 30) {
            setError("Le nom d'utilisateur doit contenir entre 3 et 30 caractères.")
            return
        }
        if (password.length < 6) {
            setError('Le mot de passe doit avoir au moins 6 caractères.')
            return
        }
        if (password !== confirm) {
            setError('Les mots de passe ne correspondent pas.')
            return
        }

        setError('')
        setSubmitting(true)
        try {
            await register(fullName, username, password)
            navigate('/', { replace: true })
        } catch (err) {
            setError(getErrorMessage(err))
        } finally {
            setSubmitting(false)
        }
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }

    return (
        <AuthLayout
            title="Créer votre compte"
            subtitle="Rejoignez Plume en quelques secondes."
            footer={
                <>
                    Déjà inscrit ?{' '}
                    <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
                        Se connecter
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                    <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-slate-700">
                        Nom complet
                    </label>
                    <input id="fullName" type="text" ref={fullNameRef} autoComplete="name" className="input" />
                </div>
                <div>
                    <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-slate-700">
                        Nom d'utilisateur
                    </label>
                    <input id="username" type="text" ref={usernameRef} autoComplete="username" className="input" />
                </div>
                <div>
                    <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                        Mot de passe
                    </label>
                    <input id="password" type="password" ref={passwordRef} autoComplete="new-password" className="input" />
                </div>
                <div>
                    <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium text-slate-700">
                        Confirmer le mot de passe
                    </label>
                    <input id="confirm" type="password" ref={confirmRef} autoComplete="new-password" className="input" />
                </div>

                {error && (
                    <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                        {error}
                    </div>
                )}

                <button type="submit" className="btn-primary w-full py-2.5" disabled={submitting}>
                    {submitting && <Loader2 size={16} className="animate-spin" />}
                    {submitting ? 'Création…' : "S'inscrire"}
                </button>
            </form>
        </AuthLayout>
    )
}