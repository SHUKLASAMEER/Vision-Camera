import LensMark from '@/shared/components/LensMark'

function HeaderStats({ stats }) {
  return (
    <dl className="flex divide-x divide-white/15">
      {stats.map(({ label, value, isAlert }) => (
        <div key={label} className="flex flex-1 flex-col-reverse px-4 first:pl-0 last:pr-0 sm:flex-none sm:px-7">
          <dt className="text-xs whitespace-nowrap text-brand-100">{label}</dt>
          <dd
            className={`text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${isAlert ? 'text-orange-300' : 'text-white'}`}
          >
            {value.toLocaleString('en-IN')}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function PageHeader({ title, subtitle, action, stats }) {
  return (
    <header className="relative isolate overflow-hidden rounded-2xl bg-linear-to-br from-brand-600 to-brand-900 px-4 py-5 text-white sm:px-7 sm:py-6">
      <LensMark className="pointer-events-none absolute -top-16 -right-14 -z-10 size-64 text-white/12 sm:-top-14 sm:right-6 sm:size-80" />
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 max-w-xl text-sm text-brand-100">{subtitle}</p>}
        </div>
        {action && <div className="flex flex-wrap gap-2 sm:gap-3 xl:shrink-0">{action}</div>}
      </div>
      {stats && (
        <div className="mt-5 border-t border-white/15 pt-4">
          <HeaderStats stats={stats} />
        </div>
      )}
    </header>
  )
}

export default PageHeader
