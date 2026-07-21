import { User } from 'lucide-react'

function Avatar({ size = 40, className = '' }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gray-200 text-gray-400 overflow-hidden shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <User size={size * 0.55} />
    </div>
  )
}

export default Avatar
