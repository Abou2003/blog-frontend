import React, { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../api/axios'
import AuthLayout from '../components/AuthLayout'

export default function Login() {
    const { login, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const usernameRef = useRef(null)
    const passwordRef = useRef(null)

    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        usernameRef.current?.focus()
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const username = usernameRef.current.value.trim()
        const password = passwordRef.current.value

        if (!username || !password) {
            setError('Veuillez remplir tous les champs.')
            return
        }

        setError('')
        setSubmitting(true)
        try {
            await login(username, password)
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
            title="Bon retour 👋"
            subtitle="Connectez-vous pour retrouver vos articles."
            footer={
                <>
                    Pas encore de compte ?{' '}
                    <Link to="/register" className="font-semibold text-indigo-600 hover:underline">
                        S'inscrire
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                    <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-slate-700">
                        Nom d'utilisateur
                    </label>
                    <input
                        type="text"
                        ref={usernameRef}
                        id="username"
                        autoComplete="username"
                        className="input"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                        Mot de passe
                    </label>
                    <input
                        type="password"
                        ref={passwordRef}
                        id="password"
                        autoComplete="current-password"
                        className="input"
                    />
                </div>

                {error && (
                    <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                        {error}
                    </div>
                )}

                <button type="submit" className="btn-primary w-full py-2.5" disabled={submitting}>
                    {submitting && <Loader2 size={16} className="animate-spin" />}
                    {submitting ? 'Connexion…' : 'Se connecter'}
                </button>
            </form>
        </AuthLayout>
    )
}