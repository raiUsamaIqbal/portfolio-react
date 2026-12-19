import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { navigation, profile } from '@/profile'
import './Header.css'

export function Header() {
  const [isOpen, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')]
    function trackSection() {
      setScrolled(window.scrollY > 12)
      const marker = (header.current?.offsetHeight ?? 0) + 72
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      // On tall screens several anchors can land at the same scroll position.
      if (atEnd) {
        const target = sections.find((item) => item.id === window.location.hash.slice(1))
        const top = target?.getBoundingClientRect().top ?? -1
        setCurrent(
          target && top >= (header.current?.offsetHeight ?? 0) - 1
            ? target.id
            : 'contact',
        )
        return
      }
      const section = sections
        .filter((item) => item.getBoundingClientRect().top <= marker)
        .at(-1)
      setCurrent(section?.id ?? 'home')
    }
    trackSection()
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('resize', trackSection)
    window.addEventListener('hashchange', trackSection)
    return () => {
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('resize', trackSection)
      window.removeEventListener('hashchange', trackSection)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const desktop = window.matchMedia('(min-width: 701px)')
    function close() {
      setOpen(false)
    }
    function dismiss(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close()
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      desktop.removeEventListener('change', close)
    }
  }, [isOpen])

  return (
    <header className={'site-header' + (scrolled || isOpen ? ' solid' : '')} ref={header}>
      <div className="container header-content">
        <a
          className="brand"
          aria-label={profile.name + ' home'}
          href="#home"
          onClick={() => setOpen(false)}
        >
          <img width="36" height="36" src="/mark.svg" alt="" />
          {profile.name}
        </a>
        <div className="header-actions">
          <a
            className="button button-primary"
            href="#contact"
            aria-current={current === 'contact' ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            Let’s Talk <ArrowUpRight size={18} />
          </a>
          <button
            type="button"
            className="menu-button"
            ref={menuButton}
            aria-controls="navigation"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={isOpen ? 'is-open' : ''}>
          {navigation.map((label) => {
            const id = label.toLowerCase()
            return (
              <a
                key={id}
                href={'#' + id}
                aria-current={id === current ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
