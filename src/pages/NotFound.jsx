import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 pt-24 pb-12 text-center text-white bg-black">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." />
      <h1 className="mb-4 text-6xl font-bold md:text-8xl">404</h1>
      <p className="mb-8 text-xl text-gray-300">Page not found</p>
      <p className="max-w-md mb-10 text-gray-400">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="px-6 py-3 font-semibold text-white transition-colors bg-gray-800 border border-gray-700 hover:bg-black hover:border-white"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
