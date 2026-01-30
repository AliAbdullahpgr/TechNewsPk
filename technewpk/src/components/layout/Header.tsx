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
      <div className="bg-black text-white py-1 text-xs">
        <div className="container-main flex justify-between items-center h-8">
          <div className="font-medium">{currentDate}</div>
          <div className="flex items-center gap-3">
            {/* Social Placeholders */}
            <a href="#" className="hover:text-brand-yellow">FB</a>
            <a href="#" className="hover:text-brand-yellow">TW</a>
            <a href="#" className="hover:text-brand-yellow">IG</a>
            <a href="#" className="hover:text-brand-yellow">YT</a>
            <a href="#" className="hover:text-brand-yellow">TK</a>
          </div>
        </div>
      </div>

      {/* 2. Main Header - Logo & Search */}
      <div className="bg-white py-6 border-b border-gray-100">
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
        <div className="bg-gray-100 border-b border-gray-200 py-4">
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
