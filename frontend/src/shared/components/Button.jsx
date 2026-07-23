import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary: 'bg-orange-500 text-white hover:bg-orange-600',
  outline: 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50',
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
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  )
}

export default Button
