import Link from 'next/link'
import { Logo } from './Logo'

const categories = [
  { name: 'Hackathons', href: '/hackathons' },
  { name: 'Events', href: '/events' },
  { name: 'Scholarships', href: '/scholarships' },
  { name: 'Grants', href: '/grants' },
  { name: 'Conferences', href: '/conferences' },
  { name: 'Courses', href: '/courses' },
]

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Subscribe', href: '/subscribe' },
  { name: 'Submit Opportunity', href: '/about' },
  { name: 'Privacy Policy', href: '/about' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-950 text-white border-t-4 border-gray-800">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Logo variant="inverted" />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4 font-medium">
              Pakistan's Tech Opportunities, Daily
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Curating hackathons, scholarships, events, grants, and more for Pakistan's tech community.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              {categories.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors font-medium"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors font-medium"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
              Connect
            </h4>
            <div className="flex gap-2 mb-4">
              <a
                href="https://twitter.com/technewpk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors"
                aria-label="Twitter"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/technewpk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
            <div className="space-y-2 text-xs">
              <a href="mailto:hello@technewpk.com" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 font-medium">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@technewpk.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500 font-medium">
              &copy; {currentYear} TechNews pk. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Made for Pakistan's tech community
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
