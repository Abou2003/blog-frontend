import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import MyArticles from './pages/MyArticles'
import Friends from './pages/Friends'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Layout from './components/Layout'
import { useAuth } from './context/AuthContext'
import ArticleDetail from './pages/ArticleDetail'


function App() {
  const { user, loading } = useAuth()

  if (loading) return <p>Chargement...</p>

  return (
    <Routes>
      {/* Pages protégées : affichées dans le Layout (navbar + contenu) */ }
      
      <Route element={user ? <Layout /> : <Navigate to="/login" replace />}>
      <Route index element={<Dashboard />} />
      <Route path="articles" element={<MyArticles />} />
      <Route path="friends" element={<Friends />} />
      <Route path="articles/:id" element={<ArticleDetail />} />
      
        
      </Route>

      {/* Pages publiques : sans navbar */}
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App