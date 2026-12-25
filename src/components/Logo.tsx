import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-bold" aria-label="Fentrix Technologies home">
      <img src="/images/logo-mark.svg" alt="" width={30} height={30} />
      <span>Fentrix</span>
    </Link>
  )
}
