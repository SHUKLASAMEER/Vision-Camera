import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown } from 'lucide-react'
import { placeBeside } from '@/shared/utils/placeBeside'

const LIST_MAX_HEIGHT = 240

// Accepts either plain strings/numbers or { value, label, keywords } objects.
// `keywords` (defaults to label) is the composite text a query is matched
// against — callers compose it to enable multi-field search (e.g. a Part
// dropdown searchable by both name and code).
function normalizeOptions(options) {
  return (options ?? []).map((option) => {
    if (option && typeof option === 'object') {
      const label = option.label ?? String(option.value)
      return {
        value: option.value,
        label,
        keywords: String(option.keywords ?? label).toLowerCase(),
      }
    }
    return { value: option, label: String(option), keywords: String(option).toLowerCase() }
  })
}

function SearchableSelect({
  label,
  placeholder = 'Search...',
  value,
  onChange,
  options,
  error,
  className = '',
  emptyMessage = 'No matching records found',
  disabled = false,
}) {
  const normalized = useMemo(() => normalizeOptions(options), [options])
  const selected = useMemo(
    () => normalized.find((option) => String(option.value) === String(value)) ?? null,
    [normalized, value],
  )

  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const [position, setPosition] = useState({})

  const inputId = useId()
  const fieldRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return normalized
    return normalized.filter((option) => option.keywords.includes(q))
  }, [normalized, query])

  const showClearRow = query === '' && Boolean(selected)

  useEffect(() => {
    setHighlightedIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return

    function updatePosition() {
      const rect = fieldRef.current?.getBoundingClientRect()
      if (!rect) return
      setPosition({ ...placeBeside(rect, LIST_MAX_HEIGHT), left: rect.left, width: rect.width })
    }

    updatePosition()
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
    return () => {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [open])

  useEffect(() => {
    function handleClickOutside(event) {
      const clickedField = fieldRef.current?.contains(event.target)
      const clickedList = listRef.current?.contains(event.target)
      if (!clickedField && !clickedList) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (open) {
      const offset = showClearRow ? 1 : 0
      const activeEl = listRef.current?.children[highlightedIndex + offset]
      activeEl?.scrollIntoView({ block: 'nearest' })
    }
  }, [highlightedIndex, open, showClearRow])

  const selectOption = (option) => {
    onChange(option ? option.value : '')
    setQuery('')
    setOpen(false)
  }

  const handleFocus = () => {
    setOpen(true)
    setQuery('')
  }

  const handleKeyDown = (event) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'Enter') {
        event.preventDefault()
        setOpen(true)
      }
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlightedIndex((prev) => Math.min(prev + 1, filtered.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlightedIndex((prev) => Math.max(prev - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (filtered[highlightedIndex]) {
        selectOption(filtered[highlightedIndex])
      }
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      setQuery('')
      inputRef.current?.blur()
    }
  }

  const displayValue = open ? query : (selected?.label ?? '')
  const borderClass = error ? 'border-red-400' : 'border-gray-300'

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-xs font-medium text-gray-600">{label}</label>
      )}
      <div className="relative" ref={fieldRef}>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          autoComplete="off"
          placeholder={placeholder}
          value={displayValue}
          disabled={disabled}
          onFocus={handleFocus}
          onChange={(event) => {
            setQuery(event.target.value)
            if (!open) setOpen(true)
          }}
          onKeyDown={handleKeyDown}
          className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base text-gray-800 transition-colors focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 sm:text-sm placeholder:text-gray-400 focus:outline-none ${borderClass}`}
        />
        <ChevronDown
          size={16}
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}

      {open &&
        createPortal(
          <ul
            ref={listRef}
            role="listbox"
            style={{ position: 'fixed', ...position }}
            className="z-[1300] overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
          >
            {showClearRow && (
              <li>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectOption(null)}
                  className="block w-full px-3 py-2 text-left text-sm text-gray-400 hover:bg-gray-50"
                >
                  {placeholder}
                </button>
              </li>
            )}
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-gray-400">{emptyMessage}</li>
            ) : (
              filtered.map((option, index) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => selectOption(option)}
                    className={`block w-full px-3 py-2 text-left text-sm ${
                      index === highlightedIndex
                        ? 'bg-orange-50 text-orange-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {option.label}
                  </button>
                </li>
              ))
            )}
          </ul>,
          document.body,
        )}
    </div>
  )
}

export default SearchableSelect
