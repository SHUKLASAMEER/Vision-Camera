// The unit word only appears on phone cards, where there is no column title.
function QtyBadge({ qty, unit, isLow = false }) {
  return (
    <span
      title={isLow ? 'Running low' : undefined}
      className={`inline-flex min-w-10 items-center justify-center gap-1 rounded-full px-2.5 py-1 text-sm font-bold tabular-nums ${isLow ? 'bg-amber-100 text-amber-900' : 'bg-brand-50 text-brand-800'}`}
    >
      {qty}
      <span className="text-xs font-medium md:hidden">{unit}</span>
    </span>
  )
}

export default QtyBadge
