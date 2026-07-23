function TopTitleBar({ title }) {
  return (
    <div className="flex h-9 shrink-0 items-center bg-black px-6">
      <span className="text-sm text-gray-300">{title}</span>
    </div>
  )
}

export default TopTitleBar
