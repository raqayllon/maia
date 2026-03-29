'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const s = window.pageYOffset
      if (navRef.current) {
        navRef.current.style.transform =
          s > lastScrollY.current && s > 100
            ? 'translateY(-100%)'
            : 'translateY(0)'
      }
      lastScrollY.current = s
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <nav ref={navRef}>
      <div className="w">
        <Link href="#" className="logo">
          MA<span className="ai">I</span>A
        </Link>

        <div className={`nv${open ? ' open' : ''}`} id="nav">
          <Link href="#system" onClick={closeMenu}>El sistema</Link>
          <Link href="#agents" onClick={closeMenu}>Agentes</Link>
          <Link href="#powers" onClick={closeMenu}>Qué hacemos</Link>
          <Link href="#pricing" onClick={closeMenu}>Precios</Link>
          <Link href="#contact" className="nv-cta" onClick={closeMenu}>
            Descubre MAIA
          </Link>
        </div>

        <button
          className="ham"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </nav>
  )
}
