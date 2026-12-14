import React, { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';

import { Link, Navigate, useNavigate } from 'react-router-dom';

export default function Login() {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const usernameRef = useRef(null)
    const passwordRef = useRef(null)

    const [error, setError] = useState("");
    const [submitting, setSubmiting] = useState(false);

    useEffect(() => {
        usernameRef.current?.focus();
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const username = usernameRef.current.value.trim();
        const password = passwordRef.current.value;

        if (!username || !password) {
            setError("Veuillez remplir tous les champs.");
            return;
        }

        setError("");
        setSubmiting(true);
        try {
            await login(username, password)
            navigate("/", { replace: true })
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSubmiting(false)
        }
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="container">
            <div className="row justify-content-center align-items-center min-vh-100">
                <div className="col-11 col-sm-8 col-md-6 col-lg-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h1 className="h4 mb-1">Connexion</h1>
                            <p className="text-muted small mb-4">Accédez à votre blog personnel.</p>

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">Nom d'utilisateur</label>
                                    <input
                                        type="text"
                                        ref={usernameRef}
                                        id="username"
                                        autoComplete="username"
                                        className="form-control"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Mot de passe</label>
                                    <input
                                        type="password"
                                        ref={passwordRef}
                                        id="password"
                                        autoComplete="current-password"
                                        className="form-control"
                                    />
                                </div>

                                {error && (
                                    <div className="alert alert-danger py-2 small" role="alert">
                                        {error}
                                    </div>
                                )}

                                <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                                    {submitting && (
                                        <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                                    )}
                                    {submitting ? 'Connexion…' : 'Se connecter'}
                                </button>
                            </form>

                            <p className="text-center text-muted small mt-4 mb-0">
                                Pas encore de compte ? <Link to="/register">S'inscrire</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}