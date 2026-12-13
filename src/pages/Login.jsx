import React, { useEffect, useRef, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Login() {
    const usernameRef = useRef(null)
    const passwordRef = useRef(null)

    const [error, setError] = useState("");
    const [submitting, setSubmiting] = useState(false);

    useEffect(() =>{
        usernameRef.current?.focus();
    },[])

    async function handleSubmit(e){
        e.preventDefault()
        const username = usernameRef.current.value.trim();
        const password = passwordRef.current.value;
        
        if(!username || !password){
            setError("je vous pris de remplir tout les champs.");
            return;
        }

        setError("");
        setSubmiting(true);
       try {
        await login(username, password)
        navigation("/", {replace : true})
       } catch (err) {
        setError(getErrorMessage(err));
       }finally{
        setSubmiting(false)
       }

       if (isAuthenticated) {
        return <Navigate to="/" replace />;
        }

    }
  return (
    <div>
      <div>
        <h1>Connexion</h1>
        <p>Accedez a votre bloc personnel</p>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="">Nom d'Utilisateur</label>
                    <input type="text" ref={usernameRef} id='username' autoComplete='username' className='input' />
                </div>
                <div>
                    <label htmlFor="">Mot de passe</label>
                    <input type="password" ref={passwordRef} id='password' autoComplete='current-password'className='input' />
                </div>
                     {error && <p>{error}</p>}
                <button type='submit' disabled={submitting}>
                    {submitting ? 'Connexion' : 'Se connecter'}
                </button>

                <p>
                    Pas de compte ? {''} <Link to="/register">S'inscrire</Link>
                </p>
            </form>
      </div>
    </div>
  )
}

