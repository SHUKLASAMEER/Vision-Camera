import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-orange-500 text-white shadow-[0_8px_16px_-8px_rgb(249_115_22/0.7)] hover:bg-orange-600',
  outline: 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 hover:border-gray-400',
  // For the dark page header. On a phone it becomes an icon-over-label tile.
  header:
    'bg-white/10 text-white border border-white/20 hover:bg-white/20 max-sm:min-h-16 max-sm:flex-1 max-sm:flex-col max-sm:gap-1.5 max-sm:px-1.5 max-sm:text-center max-sm:text-xs max-sm:leading-tight max-sm:only:min-h-11 max-sm:only:flex-row max-sm:only:text-sm',
}

function Button({
  variant = 'primary',
  className = '',
  children,
  loading = false,
  disabled = false,
  ...props
}) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-[background-color,border-color,transform] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-10 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  )
}

export default Button
