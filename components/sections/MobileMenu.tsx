'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const links = [
  { label: 'Sådan virker det', href: '/saadan-virker-journalklar' },
  { label: 'Tilgang', href: '/tilgang' },
  { label: 'Sikkerhed', href: '/sikkerhed' },
  { label: 'Bag om', href: '/om' },
]

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const [navHeight, setNavHeight] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)

  // Måler headerens højde, så menuen lægger sig lige under den
  useEffect(() => {
    const nav = document.querySelector('nav')
    if (!nav) return
    const update = () => setNavHeight(nav.getBoundingClientRect().height)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [])

  // Luk ved klik udenfor
  useEffect(() => {
    if (!open) return
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const rowStyle = {
    display: 'block',
    padding: '1rem 1.5rem',
    fontFamily: 'var(--font-grotesk), system-ui, sans-serif',
    fontSize: 18,
    fontWeight: 400,
    color: '#FFFFFF',
    textDecoration: 'none',
    borderTop: '1px solid #8A8A8A',
  } as const

  return (
    <div ref={menuRef} className="md:hidden">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Luk menu' : 'Åbn menu'}
        aria-expanded={open}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 5,
          width: 24,
          height: 24,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        <span style={{ display: 'block', width: 24, height: 2, backgroundColor: '#FFFFFF' }} />
        <span style={{ display: 'block', width: 24, height: 2, backgroundColor: '#FFFFFF' }} />
        <span style={{ display: 'block', width: 24, height: 2, backgroundColor: '#FFFFFF' }} />
      </button>

      {open && navHeight > 0 && (
        <div
          style={{
            position: 'fixed',
            top: navHeight,
            left: 0,
            right: 0,
            backgroundColor: '#111111',
            zIndex: 499,
          }}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} style={rowStyle}>
              {link.label}
            </Link>
          ))}
          <a href="https://app.journalklar.dk" onClick={() => setOpen(false)} style={rowStyle}>
            Log ind
          </a>
        </div>
      )}
    </div>
  )
}
