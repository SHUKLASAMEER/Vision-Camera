const TONES = [
  'bg-brand-100 text-brand-700',
  'bg-orange-100 text-orange-800',
  'bg-emerald-100 text-emerald-800',
  'bg-violet-100 text-violet-800',
  'bg-rose-100 text-rose-800',
]

function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.length > 1 ? `${words[0][0]}${words.at(-1)[0]}` : (words[0] ?? '?').slice(0, 2)
}

// The same name always gets the same colour.
function getTone(name) {
  const total = [...name].reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)) % 9973, 7)
  return TONES[total % TONES.length]
}

function InitialsAvatar({ name = '', className = 'size-10 rounded-full text-sm' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-bold uppercase ${getTone(name)} ${className}`}
    >
      {getInitials(name)}
    </span>
  )
}

export default InitialsAvatar
