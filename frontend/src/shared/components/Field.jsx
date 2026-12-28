import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

function Field({ label, type = 'text', placeholder, options, className = '', error, ...rest }) {
  const id = useId()
  const borderClass = error ? 'border-red-400' : 'border-gray-300'

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-gray-600">
        {label}
      </label>
      {type === 'select' ? (
        <div className="relative">
          <select
            id={id}
            className={`w-full appearance-none rounded-lg border bg-white px-3 py-2.5 text-base text-gray-800 transition-colors focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 sm:text-sm focus:outline-none ${borderClass}`}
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
          id={id}
          type={type}
          placeholder={placeholder}
          className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base text-gray-800 transition-colors focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 sm:text-sm placeholder:text-gray-400 focus:outline-none ${borderClass}`}
          {...rest}
        />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}

export default Field
