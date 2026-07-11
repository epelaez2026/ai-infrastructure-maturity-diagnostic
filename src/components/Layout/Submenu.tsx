import React from 'react'

interface SubmenuProps {
  activeItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onItemClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
}

export const Submenu: React.FC<SubmenuProps> = ({ activeItem, onItemClick, menuOpen }) => {
  const items = [
    { id: 'selfDiagnostic', label: 'Self-Diagnostic' },
    { id: 'clearfoundation', label: 'ClearFoundation Assessment' },
    { id: 'faqs', label: 'FAQs' },
  ] as const

  return (
    <nav
      className={`layout-submenu ${menuOpen ? 'open' : ''}`}
      aria-label="Main navigation"
    >
      {items.map((item) => (
        <button
          key={item.id}
          className={`submenu-item ${activeItem === item.id ? 'active' : ''}`}
          onClick={() => onItemClick(item.id)}
          aria-current={activeItem === item.id ? 'page' : undefined}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

export default Submenu
