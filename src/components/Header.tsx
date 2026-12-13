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
    <header className="sticky top-0 z-50 glass-header border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
            </svg>
          </div>
          <span className="text-lg font-bold text-gray-900">AudioFacil</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="px-3 py-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t.name}
            </Link>
          ))}
          <Link href="/blog" className="px-3 py-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">Blog</Link>
          <Link href="/cortar-audio" className="ml-2 px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5 transition-all">
            Comecar agora
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600 hover:text-gray-900" aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 px-4 py-3 space-y-1">
          {tools.map(t => (
            <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-2 px-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              {t.name}
            </Link>
          ))}
          <Link href="/blog" onClick={() => setOpen(false)} className="block py-2 px-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50">Blog</Link>
          <Link href="/cortar-audio" onClick={() => setOpen(false)} className="block py-2 px-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-center">
            Comecar agora
          </Link>
        </nav>
      )}
    </header>
  )
}
