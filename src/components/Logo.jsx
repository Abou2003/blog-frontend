import { PenLine } from 'lucide-react'

export default function Logo({ light = false, withText = true }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${
          light ? 'bg-white/20' : 'bg-brand-600'
        }`}
      >
        <PenLine size={18} strokeWidth={2.4} />
      </span>
      {withText && (
        <span className={`font-serif text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-stone-900'}`}>
          Plume
        </span>
      )}
    </span>
  )
}