import React from 'react'
import {useRef , useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Register() {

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
        if(!username || !password || !fullName){
                setError("je vous pris de remplir tout les champs.");
                return;
        }
        if(username.length < 3 || username.length > 30){
            setError("le nom d'utilusateur doit contenir entre 3 et 30 caractere")
            return
        }
        if(password.length < 6){
            setError("le mot de passe doit avoir au moins 6 caractere")
            return
        }
        if(password !== confirm){
            setError("les mots de passe ne correspond pas");
        }

        setError("");
        setSubmiting(true);
            try {
                await login(fullName, username, password)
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
        <h1>creer un compte</h1>
        <p>Rejoingnez le bloc en quelque seconde </p>
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="" className='Label'>Nom Complet</label>
                    <input id='fullname' type="text" ref={fullNameRef} autoComplete='name' className='input' />
                </div>
                <div>
                    <label htmlFor="" className='Label'>Nom d'Utilisateur</label>
                    <input id='username' type="text" ref={usernameRef} autoComplete='username' className='input' />
                </div>
                <div>
                    <label htmlFor="" className='Label'>Mot de passe</label>
                    <input id='password' type="password" ref={passwordRef} autoComplete='new-password' className='input' />
                </div>
                <div>
                    <label htmlFor="" className='Label'>Confirme Mot de passe</label>
                    <input id='confirm' type="password" ref={confirmRef} autoComplete='new-password' className='input' />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}

                <button type='submit' disabled={submitting} className="btn-primary w-full">
                    {submitting ? 'Creation': 'S_inscrire'}
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-gray-500">
                Déjà inscrit ?{' '}
                    <Link to="/login" className="font-medium text-indigo-600 hover:underline">
                        Se connecter
                    </Link>
        </p>
        </div>
       </div>
    </div>
  )
}


