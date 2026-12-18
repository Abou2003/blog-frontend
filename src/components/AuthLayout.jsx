import Logo from './Logo'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-fuchsia-300/20 blur-3xl" />
        <div className="relative"><Logo light /></div>
        <div className="relative max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight">Écrivez. Partagez. Échangez avec vos amis.</h2>
          <p className="mt-4 text-indigo-100">Un espace simple pour publier vos idées et lire celles des personnes que vous suivez.</p>
        </div>
        <p className="relative text-sm text-indigo-100/80">© 2026 Plume</p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="fade-up w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>}
        </div>
      </div>
    </div>
  )
}