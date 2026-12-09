'use client'

import { useState } from 'react'
import Link from 'next/link'

const tools = [
  { name: 'Cortar Audio', href: '/cortar-audio' },
  { name: 'Converter Audio', href: '/converter-audio' },
  { name: 'Criar Toque', href: '/criar-toque' },
  { name: 'Ajustar Volume', href: '/ajustar-volume' },
  { name: 'Juntar Audios', href: '/juntar-audios' },
  { name: 'Gravar Voz', href: '/gravar-voz' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-primary-600">AudioFacil</Link>
        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
          {tools.map(t => <Link key={t.href} href={t.href} className="hover:text-primary-600 transition-colors">{t.name}</Link>)}
          <Link href="/blog" className="hover:text-primary-600 transition-colors">Blog</Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600" aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2">
          {tools.map(t => <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-1 text-gray-600 hover:text-primary-600">{t.name}</Link>)}
          <Link href="/blog" onClick={() => setOpen(false)} className="block py-1 text-gray-600 hover:text-primary-600">Blog</Link>
        </nav>
      )}
    </header>
  )
}
