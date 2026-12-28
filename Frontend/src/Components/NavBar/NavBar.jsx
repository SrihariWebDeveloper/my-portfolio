import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', icon: 'bi-house-door-fill' },
  { to: '/projects', label: 'Projects', icon: 'bi-grid-fill' },
  { to: '/collections', label: 'Collections', icon: 'bi-collection-fill' },
  { to: '/connect', label: 'Connect', icon: 'bi-chat-dots-fill' },
]

const NavBar = ({ theme, toggleTheme }) => {
  return (
    <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#E7E0D6] bg-white/95 px-3 py-2 shadow-[0_12px_35px_rgba(28,25,23,0.12)] backdrop-blur">
      <div className="flex items-center gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            aria-label={link.label}
            title={link.label}
            className={({ isActive }) =>
              `grid h-10 w-10 place-items-center rounded-full text-lg transition ${
                isActive && !link.to.includes('#')
                  ? 'nav-active bg-[#1C1917] text-[#FAF6F0]'
                  : 'nav-link text-[#57534E] hover:bg-[#EFECE6] hover:text-[#1C1917]'
              }`
            }
          >
            <i className={`bi ${link.icon}`} />
          </NavLink>
        ))}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle black and white theme"
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="nav-link grid h-10 w-10 place-items-center rounded-full text-lg text-[#57534E] transition hover:bg-[#EFECE6] hover:text-[#1C1917]"
        >
          <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} />
        </button>
      </div>
    </nav>
  )
}

export default NavBar
