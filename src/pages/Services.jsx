import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { services, headings, hero } from '../lib/homeContent'

function Services() {
  return (
    <>
      <SEO title="Services" description="Services offered by atomicustadh: web development, web design, translation, teaching, technical support and more." />
      <div
        className="fixed inset-0 z-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${hero.backgroundImage || "/images/my_profile_e.png"})` }}
      >
        <div className="absolute inset-0 bg-surface/30" />
      </div>

      <div className="relative z-10 min-h-screen pt-24 pb-16">
        <section className="bg-surface/40 text-on-surface">
          <div className="max-w-container px-6 py-16 mx-auto">
            <h1 className="mb-12 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">
              {headings.services}
            </h1>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="p-6 transition-colors border rounded-lg border-outline/60 bg-surface-container duration-state hover:bg-surface-container-high"
                >
                  <h2 className="mb-3 text-title-lg text-on-surface">{service.title}</h2>
                  <p className="leading-relaxed text-body-md text-on-surface-muted">
                    {service.description}
                  </p>
                  <Link
                    to={`/request-service?service=${encodeURIComponent(service.title)}`}
                    className="inline-block px-4 py-2 mt-4 font-semibold transition-colors rounded-full bg-accent text-label-lg text-on-accent duration-state hover:bg-accent-container hover:text-on-accent-container"
                  >
                    Request {service.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Services
