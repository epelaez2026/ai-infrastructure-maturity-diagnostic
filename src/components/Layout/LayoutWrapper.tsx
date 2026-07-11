import React, { useEffect } from 'react'
import Header from './Header'
import Submenu from './Submenu'

interface LayoutWrapperProps {
  children: React.ReactNode
  activeSubmenuItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onSubmenuClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
  onMenuToggle: () => void
}

export const LayoutWrapper: React.FC<LayoutWrapperProps> = ({
  children,
  activeSubmenuItem,
  onSubmenuClick,
  menuOpen,
  onMenuToggle,
}) => {
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        onMenuToggle()
      }
    }

    window.addEventListener('keydown', handleEscapeKey)
    return () => {
      window.removeEventListener('keydown', handleEscapeKey)
    }
  }, [menuOpen, onMenuToggle])

  return (
    <div className="layout">
      <Header menuOpen={menuOpen} onMenuToggle={onMenuToggle} />
      <Submenu
        activeItem={activeSubmenuItem}
        onItemClick={onSubmenuClick}
        menuOpen={menuOpen}
      />
      <main className="layout-main-content">{children}</main>
    </div>
  )
}

export default LayoutWrapper
