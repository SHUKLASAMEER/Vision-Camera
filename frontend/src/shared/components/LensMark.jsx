const TICKS = Array.from({ length: 48 }, (_, index) => index * 7.5)

// The camera reticle from the login screen, as a quiet line drawing.
function LensMark({ className = '' }) {
  return (
    <svg viewBox="0 0 280 280" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <circle cx="140" cy="140" r="104" />
      {TICKS.map((angle) => (
        <path key={angle} d={angle % 30 === 0 ? 'M140 40v12' : 'M140 44v6'} transform={`rotate(${angle} 140 140)`} />
      ))}
      <circle cx="140" cy="140" r="72" strokeWidth="6" />
      <circle cx="140" cy="140" r="48" />
      <circle cx="140" cy="140" r="20" strokeWidth="4" />
    </svg>
  )
}

export default LensMark
