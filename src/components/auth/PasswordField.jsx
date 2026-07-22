import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function PasswordField({ label, error, ...rest }) {
  const [visible, setVisible] = useState(false)
  const borderClass = error ? 'border-red-400' : 'border-gray-200'

  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium italic text-gray-500">
        {label}
      </label>
      <div className={`flex items-center rounded-lg border px-3 ${borderClass}`}>
        <input
          type={visible ? 'text' : 'password'}
          placeholder="Enter your password"
          className="w-full bg-transparent py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
          {...rest}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="text-gray-400 hover:text-gray-600"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default PasswordField
