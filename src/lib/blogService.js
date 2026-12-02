const postFiles = import.meta.glob('/content/posts/*.json', {
  eager: true,
  import: 'default',
})

function slugFromPath(path) {
  return path.split('/').pop().replace(/\.json$/, '')
}

function toDate(value) {
  if (value instanceof Date) return value
  const date = new Date(value || 0)
  return Number.isNaN(date.getTime()) ? new Date(0) : date
}

function normalize(path, data) {
  const fallbackSlug = slugFromPath(path)

  return {
    slug: data.slug || fallbackSlug,
    title: data.title || fallbackSlug,
    excerpt: data.excerpt || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    date: toDate(data.date),
    draft: Boolean(data.draft),
    content: data.content || '',
  }
}

const posts = Object.entries(postFiles)
  .map(([path, data]) => normalize(path, data))
  .sort((a, b) => b.date - a.date)

export function getPosts() {
  return posts.filter((post) => !post.draft)
}

export function getPostBySlug(slug) {
  return getPosts().find((post) => post.slug === slug) || null
}
