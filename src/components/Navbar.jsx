import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, PenLine, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'
import Avatar from './Avatar'

const linkClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" className="mr-2 sm:mr-4"><Logo /></NavLink>
          <NavLink to="/" end className={linkClass}>
            <LayoutDashboard size={16} /><span className="hidden sm:inline">Tableau de bord</span>
          </NavLink>
          <NavLink to="/articles" className={linkClass}>
            <PenLine size={16} /><span className="hidden sm:inline">Mes articles</span>
          </NavLink>
          <NavLink to="/friends" className={linkClass}>
            <Users size={16} /><span className="hidden sm:inline">Amis</span>
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <Avatar name={user?.fullName || user?.username} seed={user?.username} size="sm" />
            <span className="text-sm font-medium text-slate-700">{user?.fullName || user?.username}</span>
          </div>
          <button onClick={handleLogout} className="btn-secondary" title="Déconnexion">
            <LogOut size={15} /><span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </nav>
    </header>
  )
}