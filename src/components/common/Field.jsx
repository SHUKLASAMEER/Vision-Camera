import { ChevronDown } from 'lucide-react'

function Field({ label, type = 'text', placeholder, options, defaultValue, className = '' }) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-medium italic text-gray-500">
        {label}
      </label>
      {type === 'select' ? (
        <div className="relative">
          <select
            defaultValue={defaultValue}
            className="w-full appearance-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 focus:outline-none"
          >
            <option value="">{placeholder}</option>
            {options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400"
          />
        </div>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
        />
      )}
    </div>
  )
}

export default Field
