const LINKS = {
  phone: (value) => `tel:${value.replace(/[^\d+]/g, '')}`,
  email: (value) => `mailto:${encodeURIComponent(value).replace('%40', '@')}`,
}

// Tapping a number calls it, tapping an address starts an email.
function ContactLink({ type, value }) {
  if (!value) return null
  return (
    <a href={LINKS[type](String(value))} className="text-brand-700 underline-offset-2 hover:underline">
      {value}
    </a>
  )
}

export default ContactLink
