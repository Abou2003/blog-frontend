
export default function EmptyState({ icon: Icon, title, text, children }) {
  return (
    <div className="fade-up rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
        <Icon size={22} />
      </span>
      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}