import { Link } from 'react-router-dom'

function BlogCard({ post }) {
  const date = post.date instanceof Date ? post.date : new Date()

  return (
    <Link to={`/blog/${post.slug}`} className="block p-6 transition-colors border rounded-lg border-outline/60 bg-surface-container duration-state hover:bg-surface-container-high">
      <h3 className="mb-2 font-display text-headline-md text-on-surface transition-colors duration-state hover:text-primary">{post.title}</h3>
      <p className="mb-4 text-body-md text-on-surface-muted line-clamp-2">{post.excerpt}</p>
      <div className="font-mono text-label-sm text-on-surface-muted">
        <span>{date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>
      {post.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map((tag) => (
            <span key={tag} className="px-2 py-1 font-mono rounded-full bg-surface-container-high text-label-sm text-on-surface-muted">
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}

export default BlogCard
