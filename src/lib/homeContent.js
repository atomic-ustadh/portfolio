import home from '../../content/home.json'

export const hero = home.hero ?? {}
export const about = {
  heading: home.about?.heading ?? 'About Me',
  paragraphs: home.about?.paragraphs ?? [],
}
export const services = home.services?.items ?? []
export const projects = home.projects?.items ?? []
export const skills = home.skills?.items ?? []

export const headings = {
  about: home.about?.heading ?? 'About Me',
  services: home.services?.heading ?? 'Services I Offer',
  projects: home.projects?.heading ?? 'Projects',
  skills: home.skills?.heading ?? 'Skills',
}
