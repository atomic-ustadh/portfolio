import SEO from '../components/SEO'
import starIcon from '../images/star.svg'
import { projects, headings, hero } from '../lib/homeContent'

function Projects() {
  return (
    <>
      <SEO title="Projects" description="Selected projects by atomicustadh: web apps, blogs, and language research." />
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
              {headings.projects}
            </h1>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                  <h2 className="mb-2 font-display text-headline-md text-on-surface">
                    {project.title}
                  </h2>

                  <p className="mb-4 text-body-md text-on-surface-muted">
                    {project.description}
                  </p>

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
      </div>
    </>
  )
}

export default Projects
