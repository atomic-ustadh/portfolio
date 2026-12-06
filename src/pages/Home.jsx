import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "../components/SEO";
import { hero, about, skills, headings } from "../lib/homeContent";

function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "")
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 100)
    }
  }, [hash])
  return (
    <>
      <SEO
        title="Home"
        description="Atomic Ustadh - Welcome to my personal portfolio website! I'm Abdurrahman Luqman Yusuf, a Frontend Dev"
      />
      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${hero.backgroundImage || "/images/my_profile_e.png"})` }}
      >
        <div className="absolute inset-0 bg-surface/30" />
      </div>
      {/* Background Image with Overlay */}

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="flex items-center justify-center min-h-screen px-6 mt-8">
          <div className="max-w-container text-left text-on-surface">
            <h1 className="mt-20 mb-4 font-display text-display-lg-mobile text-on-surface md:text-display-lg">
              {hero.name}
            </h1>
            <p className="mb-2 text-left font-mono text-label-sm uppercase tracking-[0.2em] text-primary">
              {hero.alias}
            </p>
            <p className="max-w-2xl mb-8 text-body-lg text-on-surface-muted">
              {hero.tagline}
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/blog"
                className="px-6 py-3 font-semibold transition-colors rounded-full bg-primary text-on-primary duration-state hover:bg-primary-container hover:text-on-primary-container"
              >
                Read Blog
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 font-semibold transition-colors rounded-full bg-accent text-on-accent duration-state hover:bg-accent-container hover:text-on-accent-container"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </section>
        {/* Hero Section */}

        {/* About Me */}
        <section id="about" className="bg-surface-container">
          <div className="max-w-container px-6 py-16 mx-auto">
            <h2 className="mb-8 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">
              {headings.about}
            </h2>
            <div className="max-w-3xl mx-auto leading-relaxed text-body-lg text-on-surface-muted">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
        {/* About Me */}

        {/* Skills */}
        <section id="skills" className="bg-surface/40 text-on-surface">
          <div className="max-w-container px-6 py-16 mx-auto">
            <h2 className="mb-12 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">
              {headings.skills}
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="p-6 border rounded-lg border-outline/60 bg-surface-container"
                >
                  <h3 className="mb-4 text-title-lg text-on-surface">
                    {group.category}
                  </h3>
                  <ul className="space-y-2 text-body-md text-on-surface-muted">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-center">
                        <span className="w-2 h-2 mr-3 rounded-full bg-primary" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Skills */}
      </div>
    </>
  );
}

export default Home;
