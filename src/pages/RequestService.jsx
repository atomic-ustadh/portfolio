import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { services } from '../lib/homeContent'

function RequestService() {
  const [searchParams] = useSearchParams()
  const preselected = searchParams.get('service') || ''
  const [status, setStatus] = useState('idle')
  const [selectedService, setSelectedService] = useState(preselected)

  useEffect(() => {
    if (preselected) setSelectedService(preselected)
  }, [preselected])

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    })
      .then(() => {
        setStatus('success')
        form.reset()
        setSelectedService('')
      })
      .catch(() => setStatus('error'))
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-surface text-on-surface">
      <div className="max-w-2xl px-6 mx-auto">
        <h1 className="mb-4 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">Request a Service</h1>
        <p className="mb-12 text-center text-body-lg text-on-surface-muted">
          Tell me what you need and I&apos;ll get back to you.
        </p>

        {status === 'success' ? (
          <div className="py-12 text-center">
            <h2 className="mb-4 font-display text-headline-md text-on-surface">Thank You!</h2>
            <p className="text-body-md text-on-surface-muted">
              Your service request has been submitted. I&apos;ll reach out to you soon.
            </p>
          </div>
        ) : (
          <form
            name="service-request"
            method="POST"
            data-netlify="true"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <input type="hidden" name="form-name" value="service-request" />
            <input name="bot-field" hidden />

            <div>
              <label htmlFor="name" className="block mb-2 text-label-lg text-on-surface">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="w-full px-4 py-3 border rounded border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-label-lg text-on-surface">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="w-full px-4 py-3 border rounded border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block mb-2 text-label-lg text-on-surface">Phone (Whatsapp preferably)</label>
              <input
                type="tel"
                name="phone"
                id="phone"
                required
                className="w-full px-4 py-3 border rounded border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="service" className="block mb-2 text-label-lg text-on-surface">Service</label>
              <select
                name="service"
                id="service"
                required
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-3 border rounded border-outline bg-surface-container text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="" disabled className="text-on-surface-muted">Select a service</option>
                {services.map((s) => (
                  <option key={s.title} value={s.title} className="text-on-surface bg-surface-container">
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="details" className="block mb-2 text-label-lg text-on-surface">Project Description</label>
              <textarea
                name="details"
                id="details"
                rows="6"
                required
                className="w-full px-4 py-3 border rounded resize-none border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-body-md text-accent">Something went wrong. Please try again.</p>
            )}

            <button
              type="submit"
              className="w-full px-4 py-3 font-semibold transition-colors rounded-full bg-primary text-on-primary duration-state hover:bg-primary-container hover:text-on-primary-container"
            >
              Submit Request
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default RequestService
