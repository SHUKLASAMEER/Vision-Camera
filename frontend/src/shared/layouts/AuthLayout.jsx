import { Hexagon } from 'lucide-react'

function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2">
          <Hexagon className="text-orange-500" size={28} strokeWidth={2.5} />
          <span className="text-xl font-bold text-gray-900">Stock Management</span>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white px-8 py-10">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
