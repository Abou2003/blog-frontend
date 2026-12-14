import React, { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';

export default function Register() {
    const { register, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const fullNameRef = useRef(null);
    const usernameRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmRef = useRef(null);

    const [error, setError] = useState("");
    const [submitting, setSubmiting] = useState(false);

    useEffect(() => {
        fullNameRef.current?.focus();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault()
        const fullName = fullNameRef.current.value.trim();
        const username = usernameRef.current.value.trim();
        const password = passwordRef.current.value;
        const confirm = confirmRef.current.value;

        if (!username || !password || !fullName) {
            setError("Veuillez remplir tous les champs.");
            return;
        }
        if (username.length < 3 || username.length > 30) {
            setError("Le nom d'utilisateur doit contenir entre 3 et 30 caractères.");
            return;
        }
        if (password.length < 6) {
            setError("Le mot de passe doit avoir au moins 6 caractères.");
            return;
        }
        if (password !== confirm) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }

        setError("");
        setSubmiting(true);
        try {
            await register(fullName, username, password)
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
                            <h1 className="h4 mb-1">Créer un compte</h1>
                            <p className="text-muted small mb-4">Rejoignez le blog en quelques secondes.</p>

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="mb-3">
                                    <label htmlFor="fullName" className="form-label">Nom complet</label>
                                    <input id="fullName" type="text" ref={fullNameRef} autoComplete="name" className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">Nom d'utilisateur</label>
                                    <input id="username" type="text" ref={usernameRef} autoComplete="username" className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Mot de passe</label>
                                    <input id="password" type="password" ref={passwordRef} autoComplete="new-password" className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="confirm" className="form-label">Confirmer le mot de passe</label>
                                    <input id="confirm" type="password" ref={confirmRef} autoComplete="new-password" className="form-control" />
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
                                    {submitting ? 'Création…' : "S'inscrire"}
                                </button>
                            </form>

                            <p className="text-center text-muted small mt-4 mb-0">
                                Déjà inscrit ? <Link to="/login">Se connecter</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}