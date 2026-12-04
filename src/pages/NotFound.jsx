import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-12 text-center text-on-surface bg-surface">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." />
      <h1 className="mb-4 font-display text-6xl text-primary md:text-8xl">404</h1>
      <p className="mb-8 text-headline-md text-on-surface">Page not found</p>
      <p className="max-w-md mb-10 text-body-md text-on-surface-muted">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="px-6 py-3 font-semibold transition-colors rounded-full bg-primary text-on-primary duration-state hover:bg-primary-container hover:text-on-primary-container"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
