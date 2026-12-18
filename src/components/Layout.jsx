import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'

function pageTitle(pathname) {
  if (pathname === '/') return 'Tableau de bord'
  if (pathname === '/articles') return 'Mes articles'
  if (pathname.startsWith('/articles/')) return 'Article'
  if (pathname === '/friends') return 'Amis'
  return ''
}

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen">
      <Sidebar />

      <div className="pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center border-b border-stone-200 bg-white/80 px-8 backdrop-blur">
          <h2 className="font-serif text-lg font-semibold text-stone-900">{pageTitle(pathname)}</h2>
        </header>

        <main className="mx-auto max-w-4xl px-8 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}