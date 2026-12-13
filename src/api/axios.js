import axios from 'axios';

export const API_URL = 'http://localhost:8080';

const api = axios.create({ baseURL : API_URL});

export function getErrorMessage(Error){
    if (!error.response) {
        return "Impossible de joindre le serveur. Vérifiez que le backend est démarré.";
    }
    if (error.response.status === 400) {
    return 'Données invalides : vérifiez les champs saisis.';
    }
    return error.response.data?.message || `Erreur ${error.response.status}`;

}

export default api;
