import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Packages', path: '/packages' },
  { label: 'Flights', path: '/flights' },
  { label: 'Hotels', path: '/hotels' },
  { label: 'Custom Tours', path: '/custom-tours' },
  { label: 'Contact', path: '/contact' },
]

const activeClass =
  'text-brand-navy after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-brand-gold after:content-["\"]'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-white/30 bg-white/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-playfair text-2xl text-brand-navy">
          TCS World Holidays
        </Link>

        <button
          className="text-brand-navy md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative text-sm font-medium transition hover:text-brand-navy ${
                  isActive ? activeClass : 'text-slate-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link className="btn-primary text-sm" to="/custom-tours">
            Plan My Trip
          </Link>
        </nav>
      </div>

      {open && (
        <nav className="space-y-3 border-t border-[#d6deea] bg-white px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-1 text-sm ${isActive ? 'text-brand-navy' : 'text-slate-600'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link className="btn-primary inline-flex text-sm" to="/custom-tours" onClick={() => setOpen(false)}>
            Plan My Trip
          </Link>
        </nav>
      )}
    </header>
  )
}
