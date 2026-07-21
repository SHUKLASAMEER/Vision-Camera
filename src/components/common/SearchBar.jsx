import { Search } from 'lucide-react'

function SearchBar({ placeholder = 'Search...', className = '' }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 ${className}`}
    >
      <Search size={18} className="text-gray-400" />
      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
      />
    </div>
  )
}

export default SearchBar
