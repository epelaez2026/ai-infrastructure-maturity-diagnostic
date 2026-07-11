import React from 'react'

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
      <div className="header-logo">DXC</div>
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
        className="header-hamburger"
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        style={{ display: 'none' }} // will be shown via CSS @media
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  )
}

export default Header
