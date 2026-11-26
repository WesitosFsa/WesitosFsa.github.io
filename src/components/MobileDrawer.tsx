import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Lang } from '../i18n/translations'

interface NavItem {
  href: string
  label: string
}

interface MobileDrawerProps {
  navLinks: NavItem[]
  lang: Lang
  onToggleLang: () => void
}

export function MobileDrawer({ navLinks, lang, onToggleLang }: MobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev || ''
      }
    }
    document.body.style.overflow = ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const drawerOverlay = (
    <div
      id="MobileDrawer"
      className={`md:hidden fixed inset-0 bg-[#07120E]/[0.98] backdrop-blur-lg ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      } transition-opacity duration-300 ease-out`}
      style={{ zIndex: 9998 }}
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
    >
      <div
        className={`flex flex-col justify-start items-center pt-24 min-h-screen h-full w-full px-6 overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-4 w-full max-w-sm">
          {navLinks.map((link) => (
            <div key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-2xl font-bold text-[#EDF2EE] hover:text-[#10B981] focus:text-[#10B981] transition-colors text-center py-1"
              >
                {link.label}
              </a>
              <div className="w-full h-px bg-[#1E352C] mt-3" />
            </div>
          ))}

          <button
            type="button"
            onClick={() => {
              onToggleLang()
              setIsOpen(false)
            }}
            className="mt-4 mx-auto px-5 py-2.5 rounded-full border border-[#1E352C] bg-[#0F211B] text-sm font-semibold text-[#EDF2EE] hover:border-[#10B981] transition"
          >
            {lang === 'en' ? '🌐 Switch to Español (ES)' : '🌐 Cambiar a English (EN)'}
          </button>
        </nav>
      </div>
    </div>
  )

  return (
    <>
      <button
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="MobileDrawer"
        aria-haspopup="true"
        type="button"
        className="md:hidden relative z-[10000] flex h-12 w-12 cursor-pointer select-none flex-col items-center justify-center gap-1"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div
          className={`h-0.5 w-[1.125rem] transition-all duration-500 bg-[#EDF2EE] ${
            isOpen ? 'origin-top-left rotate-45 translate-x-1' : ''
          }`}
        />
        <div
          className={`h-0.5 w-[1.125rem] transition-all duration-500 bg-[#EDF2EE] ${
            isOpen ? 'opacity-0' : ''
          }`}
        />
        <div
          className={`h-0.5 w-[1.125rem] transition-all duration-500 bg-[#EDF2EE] ${
            isOpen ? 'origin-bottom-left -rotate-45 translate-x-1' : ''
          }`}
        />
      </button>

      {typeof document !== 'undefined' ? createPortal(drawerOverlay, document.body) : null}
    </>
  )
}
