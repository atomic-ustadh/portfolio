function Footer() {
  return (
    <footer className="py-8 bg-surface border-t border-outline">
      <div className="max-w-container px-6 mx-auto lg:px-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <p className="font-mono text-label-sm text-on-surface-muted">
            © {new Date().getFullYear()} atomicustadh. All rights reserved.
          </p>
          <div className="flex mt-4 space-x-6 md:mt-0">
            <a
              href="https://github.com/atomicustadh"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 font-mono text-label-sm uppercase tracking-wider text-on-surface-muted transition-colors duration-state hover:text-primary"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/atomicustadh"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 font-mono text-label-sm uppercase tracking-wider text-on-surface-muted transition-colors duration-state hover:text-primary"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
