import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios';



const AuthContext = createContext(null);

export function AuthProvider({children}) {
    const [user , setUser] = useState(null);
    const [token , setToken] = useState(null);
    const [loading , setLoading] = useState(true);
    
    
    useEffect(()=>{
        try {
            const savedToken = localStorage.getItem('token');
            const savedUser = localStorage.getItem('user');
            if(savedToken && savedUser){
                setToken(savedToken);
                setUser(JSON.parse(savedUser));
            }
        } catch {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
        setLoading(false);
    },[]);

    function saveSession(data){
        const currentUser = { username : data.username , fullName : data.fullName};
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(currentUser));
        setToken(data.token);
        setUser(currentUser);
    }

    async function login(username , password) {
        const {data} = await api.post('/api/auth/login' , {username , password});
        saveSession(data);
    }

    async function register(fullName , username , password) {
        const {data} = await api.post('/api/auth/register', {fullName , username , password})
        saveSession(data);
    }

    function logout(){
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    }
    
    const value = {
        user , token , loading , isAuthenticated: Boolean(token), login , register, logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>

}

export function useAuth() {
    const context = useContext(AuthContext);
    if(!context){
        throw new Error('useAuth doit etre utiliser a l_interieur de <AuthProvider>');
    }
    return context;
}

