import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="bg-velvet">
      <nav className="page-wrap flex items-center justify-between py-4">
        <Link
          to="/"
          className="font-display text-2xl text-marquee no-underline"
        >
          EasyMovie
        </Link>

        <div className="flex gap-6 text-sm font-medium">
          <Link
            to="/"
            className="nav-link"
            activeProps={{ className: 'nav-link is-active' }}
            activeOptions={{ exact: true }}
          >
            En cartelera
          </Link>
          <Link
            to="/favoritos"
            className="nav-link"
            activeProps={{ className: 'nav-link is-active' }}
          >
            Favoritas
          </Link>
        </div>
      </nav>
      <div className="marquee-bulbs" aria-hidden="true" />
    </header>
  )
}