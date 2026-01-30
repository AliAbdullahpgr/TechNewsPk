'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Logo } from './Logo'

const navigation = [
  { name: 'Hackathons', href: '/hackathons' },
  { name: 'Events', href: '/events' },
  { name: 'Scholarships', href: '/scholarships' },
  { name: 'Grants', href: '/grants' },
  { name: 'Conferences', href: '/conferences' },
  { name: 'Courses', href: '/courses' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname()

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="flex flex-col w-full">
      {/* 1. Top Bar - Black with Date & Socials */}
      <div className="full-bleed bg-black text-white py-1 text-xs">
        <div className="container-main flex justify-between items-center h-8">
          <div className="font-medium">{currentDate}</div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-brand-yellow" aria-label="Facebook">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495V14.706h-3.13V11.08h3.13V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.627h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-yellow" aria-label="X">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2H21l-6.53 7.455L22.5 22h-6.95l-5.44-6.622L4.5 22H1.7l6.99-7.994L1.5 2h7.13l4.92 6.02L18.244 2zm-1.21 18h1.93L7.13 4H5.06l11.97 16z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-yellow" aria-label="Instagram">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 0h10c3.866 0 7 3.134 7 7v10c0 3.866-3.134 7-7 7H7c-3.866 0-7-3.134-7-7V7c0-3.866 3.134-7 7-7zm0 2C4.239 2 2 4.239 2 7v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V7c0-2.761-2.239-5-5-5H7zm11 4a1 1 0 110 2 1 1 0 010-2zm-6 1a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-yellow" aria-label="YouTube">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186a2.998 2.998 0 00-2.112-2.122C19.555 3.5 12 3.5 12 3.5s-7.555 0-9.386.564A2.998 2.998 0 00.502 6.186 31.2 31.2 0 000 12a31.2 31.2 0 00.502 5.814 2.998 2.998 0 002.112 2.122C4.445 20.5 12 20.5 12 20.5s7.555 0 9.386-.564a2.998 2.998 0 002.112-2.122A31.2 31.2 0 0024 12a31.2 31.2 0 00-.502-5.814zM9.75 15.5v-7l6.25 3.5-6.25 3.5z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-yellow" aria-label="TikTok">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.5 3.2c.66 1.9 2.1 3.37 4 3.78v3.06c-1.54.1-3.07-.37-4.5-1.32v6.46a5.5 5.5 0 11-5.5-5.5c.35 0 .69.03 1.03.1v3.03a2.5 2.5 0 10 1.97 2.43V2h3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Header - Logo & Search */}
      <div className="full-bleed bg-white py-6 border-b border-gray-200">
        <div className="container-main flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Logo />
          </Link>

          {/* Right Side: Subscribe/Ad Placeholder */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-red-600 tracking-widest uppercase mb-1">Trusted Source</span>
              <Link href="/subscribe" className="bg-brand-red text-white text-xs font-bold px-4 py-2 uppercase hover:bg-black transition-colors">
                Read Now
              </Link>
            </div>
          </div>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* 3. Navigation Bar - Black */}
      <nav className="bg-black text-white sticky top-0 z-50 shadow-md overflow-visible">
        <div className="container-main flex items-center justify-between h-12">
          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center h-full">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
              <li key={item.name} className="h-full">
                <Link
                  href={item.href}
                  className={`nav-link flex items-center h-full px-4 text-sm font-bold uppercase tracking-wide transition-colors ${isActive ? 'is-active' : ''}`}
                >
                  {item.name}
                </Link>
              </li>
            )})}
          </ul>

          {/* Utilities */}
          <div className="flex items-center gap-4 ml-auto">
            <button onClick={() => setSearchOpen(!searchOpen)} className="hover:text-brand-yellow">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="md:hidden">
              {/* Mobile only elements if needed */}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black text-white p-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
            <Link
              key={item.name}
              href={item.href}
              className={`nav-link block py-2 text-sm font-bold uppercase border-b border-gray-800 ${isActive ? 'is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          )})}
        </div>
      )}

      {/* Search Bar - Expandable */}
      {searchOpen && (
        <div className="full-bleed bg-gray-100 border-b border-gray-200 py-4">
          <div className="container-main">
            <input
              type="search"
              placeholder="Search TechNews..."
              className="w-full bg-white border border-gray-300 p-3 text-sm focus:outline-none focus:border-black"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  )
}
