import { ChevronDown } from 'lucide-react'

function Field({ label, type = 'text', placeholder, options, className = '', error, ...rest }) {
  const borderClass = error ? 'border-red-400' : 'border-gray-200'

  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-medium italic text-gray-500">
        {label}
      </label>
      {type === 'select' ? (
        <div className="relative">
          <select
            className={`w-full appearance-none rounded-lg border px-3 py-2.5 text-sm text-gray-700 focus:outline-none ${borderClass}`}
            {...rest}
          >
            <option value="">{placeholder}</option>
            {options?.map((option) => {
              const optionValue = typeof option === 'object' ? option.value : option
              const optionLabel = typeof option === 'object' ? option.label : option
              return (
                <option key={optionValue} value={optionValue}>
                  {optionLabel}
                </option>
              )
            })}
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
          className={`w-full rounded-lg border px-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none ${borderClass}`}
          {...rest}
        />
      )}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default Field
