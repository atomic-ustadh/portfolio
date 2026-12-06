import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/blog', label: 'Blog' },
    { to: '/services', label: 'Services' },
    { to: '/projects', label: 'Projects' },
    { to: '/cv', label: 'CV' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 text-on-surface transition-all duration-300 border-b ${
      isScrolled ? 'bg-surface border-outline' : 'bg-transparent border-transparent'
    }`}>
      <div className="max-w-container px-6 mx-auto lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="px-2 text-title-md font-semibold text-on-surface border-2 border-outline transition-colors duration-state hover:border-primary">
            atomic <br></br> ustadh
          </Link>

          <div className="hidden space-x-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative ${
                  location.pathname === link.to
                    ? 'text-primary font-semibold after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-accent after:content-[""]'
                    : 'text-on-surface-muted hover:text-on-surface'
                } transition-colors duration-state`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-on-surface-muted md:hidden hover:text-on-surface focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col justify-between w-6 h-5">
              <span className={`block h-0.5 bg-current transform transition ${isOpen ? 'rotate-45 translate-y-2.25' : ''}`} />
              <span className={`block h-0.5 bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transform transition ${isOpen ? '-rotate-45 -translate-y-2.25' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-outline bg-surface/95 backdrop-blur-md">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={`block px-6 py-3 border-l-2 ${
                location.pathname === link.to
                  ? 'text-primary font-semibold bg-surface-container border-accent'
                  : 'text-on-surface-muted hover:text-on-surface hover:bg-surface-container border-transparent'
              }`}
              aria-current={location.pathname === link.to ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
