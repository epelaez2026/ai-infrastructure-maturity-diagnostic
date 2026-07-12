import React from 'react'
import logoDark from '@/assets/logo/dxc-logo-dark.svg'
import logoLight from '@/assets/logo/dxc-logo-light.svg'

interface HeaderProps {
  menuOpen: boolean
  onMenuToggle: () => void
}

export const Header: React.FC<HeaderProps> = ({ menuOpen, onMenuToggle }) => {
  const navItems = [
    { icon: '≡', label: 'Industries' },
    { icon: '⬡', label: 'Platforms' },
    { icon: '◆', label: 'Advisory' },
    { icon: '★', label: 'Solutions' },
    { icon: '📊', label: 'Insights' },
  ]

  return (
    <header className="layout-header">
      <div className="header-logo">
        <img src={logoDark} alt="DXC" className="header-logo-img header-logo-dark" />
        <img src={logoLight} alt="DXC" className="header-logo-img header-logo-light" />
      </div>
      <div className="header-nav-desktop">
        {navItems.map((item) => (
          <button
            key={item.label}
            className="nav-icon"
            title={item.label}
            aria-label={`${item.label} menu`}
          >
            {item.icon}
          </button>
        ))}
      </div>
      <button
        className={`header-hamburger ${menuOpen ? 'open' : ''}`}
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  )
}

export default Header
