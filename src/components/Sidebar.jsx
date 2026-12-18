import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, PenLine, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'
import Avatar from './Avatar'

const items = [
  { to: '/', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/articles', label: 'Mes articles', icon: PenLine },
  { to: '/friends', label: 'Amis', icon: Users },
]

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium no-underline transition ${
    isActive ? 'bg-brand-700 text-white' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
  }`

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-stone-200 bg-white">
      <div className="flex h-14 items-center border-b border-stone-200 px-5">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-stone-400">Menu</p>
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={linkClass}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-stone-200 p-3">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <Avatar name={user?.fullName || user?.username} seed={user?.username} />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold text-stone-900">{user?.fullName || user?.username}</p>
            <p className="truncate text-xs text-stone-500">@{user?.username}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-secondary mt-2 w-full">
          <LogOut size={15} /> Déconnexion
        </button>
      </div>
    </aside>
  )
}