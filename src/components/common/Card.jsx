function Card({ className = '', children }) {
  return (
    <div className={`rounded-xl border border-gray-200 ${className}`}>
      {children}
    </div>
  )
}

export default Card
