const VARIANTS = {
  primary: 'bg-orange-500 text-white hover:bg-orange-600',
  outline: 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50',
}

function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
