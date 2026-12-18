import { useState } from 'react'

const SIZES = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-12 w-12 text-sm',
}

const STYLE = 'toon-head'           
const BACKGROUNDS = 'dcede3,e7e5e4,fbe5dc,e0f2fe'

export default function Avatar({ name = '?', seed, size = 'md' }) {
  const [failed, setFailed] = useState(false)

  // Si l'image ne charge pas (hors ligne...), on affiche les initiales
  if (failed) {
    const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?'
    return (
      <span className={`inline-flex shrink-0 items-center justify-center rounded-full bg-stone-600 font-semibold text-white ${SIZES[size]}`}>
        {initials}
      </span>
    )
  }

  const url = `https://api.dicebear.com/9.x/${STYLE}/svg?seed=${encodeURIComponent(seed || name)}&backgroundColor=${BACKGROUNDS}`

  return (
    <img
      src={url}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full bg-stone-100 object-cover ${SIZES[size]}`}
    />
  )
}