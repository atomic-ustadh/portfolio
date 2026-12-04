import { useState } from 'react';
import mail from '../images/mail.svg';
import telephone from '../images/telephone.svg';
import contact from '../../content/contact.json';

function Contact() {
  const [status, setStatus] = useState('idle')
  const { heading, intro, form: formContent, direct } = contact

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
      })
      .catch(() => setStatus('error'))
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-surface text-on-surface">
      <div className="max-w-2xl px-6 mx-auto">
        <h1 className="mb-4 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">{heading}</h1>
        <p className="mb-12 text-center text-body-lg text-on-surface-muted">
          {intro}
        </p>

        {status === 'success' ? (
          <div className="py-12 text-center">
            <h2 className="mb-4 font-display text-headline-md text-on-surface">{formContent.successHeading}</h2>
            <p className="text-body-md text-on-surface-muted">{formContent.successMessage}</p>
          </div>
        ) : (
          <form
             name="contact-me-form"
             method="POST"
             data-netlify="true"
             onSubmit={handleSubmit}
             className="space-y-6"
           >
             <input type="hidden" name="form-name" value="contact-me-form" />
             <input name="bot-field" hidden />
            <div>
              <label htmlFor="name" className="block mb-2 text-label-lg text-on-surface">
                {formContent.nameLabel}
              </label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="w-full px-4 py-3 border rounded border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-label-lg text-on-surface">
                {formContent.emailLabel}
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="w-full px-4 py-3 border rounded border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-label-lg text-on-surface">
                {formContent.messageLabel}
              </label>
              <textarea
                name="message"
                id="message"
                rows="6"
                required
                className="w-full px-4 py-3 border rounded resize-none border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-body-md text-accent">{formContent.errorMessage}</p>
            )}

            <button
              type="submit"
              className="w-full px-4 py-3 font-semibold transition-colors rounded-full bg-primary text-on-primary duration-state hover:bg-primary-container hover:text-on-primary-container"
            >
              {formContent.submitLabel}
            </button>
          </form>
        )}

        <div className="pt-8 mt-12 text-center border-t border-outline">
          <p className="mb-6 text-body-md text-on-surface">{direct.heading}</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
            <a
              href={`mailto:${direct.email}`}
              className="flex items-center gap-2 text-on-surface transition-colors duration-state hover:text-primary"
            >
              <img src={mail} alt="" className="w-5 h-5 brightness-0 invert" />
              {direct.emailLabel}
            </a>
            <a
              href={`tel:${direct.phone}`}
              className="flex items-center gap-2 text-on-surface transition-colors duration-state hover:text-primary"
            >
              <img src={telephone} alt="" className="w-5 h-5 brightness-0 invert" />
              {direct.phoneLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
