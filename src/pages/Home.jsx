import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "../components/SEO";
import starIcon from "../images/star.svg";
import { hero, about, services, projects, skills, headings } from "../lib/homeContent";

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

        {/* Services I Offer */}
        <section id="services" className="bg-surface/40 text-on-surface">
          <div className="max-w-container px-6 py-16 mx-auto">
            <h2 className="mb-12 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">
              {headings.services}
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="p-6 transition-colors border rounded-lg border-outline/60 bg-surface-container duration-state hover:bg-surface-container-high"
                >
                  <h3 className="mb-3 text-title-lg text-on-surface">{service.title}</h3>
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
        {/* Services I Offer */}

        {/* Projects */}
        <section id="projects" className="bg-surface/40 text-on-surface">
          <div className="max-w-container px-6 py-16 mx-auto">
            <h2 className="mb-12 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">
              {headings.projects}
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Project Card */}
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="p-6 transition-colors border rounded-lg border-outline/60 bg-surface-container duration-state hover:bg-surface-container-high"
                >
                  <div className="flex items-center justify-center h-48 mb-4 overflow-hidden rounded bg-surface-container-high text-on-surface-muted">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <span className="text-on-surface-muted">Image Not Available</span>
                    )}
                  </div>
                  <h3 className="mb-2 font-display text-headline-md text-on-surface">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 text-body-md text-on-surface-muted">
                    {project.description}
                  </p>

                  {/* Technologies Used */}
                  {project.technologies && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 font-mono rounded-full bg-surface-container-high text-label-sm text-on-surface-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Live Demo & Github */}
                  <div className="flex flex-wrap items-center gap-4">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        className="font-semibold text-primary text-label-lg hover:underline"
                      >
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        className="font-semibold text-primary text-label-lg hover:underline"
                      >
                        GitHub
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        className="flex items-center gap-1 px-3 py-1 font-mono transition-colors border rounded-full border-outline text-label-sm text-on-surface duration-state hover:border-accent hover:text-accent"
                      >
                        <img
                          src={starIcon}
                          alt="star"
                          className="w-3 h-3 brightness-0 invert"
                        />
                        Star on Github
                      </a>
                    )}
                  </div>

                  {/* GitHub Issues */}
                  {project.gitissue && (
                    <p className="mt-4 text-body-md text-on-surface-muted">
                      Want to contribute? Check opened{" "}
                      <a
                        href={project.gitissue}
                        className="text-accent hover:underline"
                      >
                        issues
                      </a>
                    </p>
                  )}

                  {/* Non-Tech Project Link */}
                  {project.link && (
                    <p className="text-body-md text-on-surface-muted">
                      Link:{" "}
                      <a
                        href={project.link}
                        className="text-accent hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Projects */}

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
