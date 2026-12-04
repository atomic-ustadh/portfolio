import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPostBySlug } from '../lib/blogService'
import SEO from '../components/SEO'

function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const data = getPostBySlug(slug)
    if (!data) {
      setError('Post not found')
      setPost(null)
    } else {
      setPost(data)
      setError(null)
    }
    setLoading(false)
  }, [slug])

  if (loading) return <div className="pt-32 text-center text-on-surface-muted">Loading...</div>
  if (error) return <div className="pt-32 text-center text-on-surface-muted">{error}</div>

  const date = post.date instanceof Date ? post.date : new Date()

  return (
    <div className="min-h-screen pt-24 pb-12 bg-surface">
      <SEO title={post.title} description={post.excerpt} />
      <article className="max-w-3xl px-6 mx-auto">
        <Link to="/blog" className="inline-block mb-8 font-mono text-label-sm uppercase tracking-wider text-on-surface-muted transition-colors duration-state hover:text-primary">
          ← Back to Blog
        </Link>

        <h1 className="mb-4 font-display text-display-lg-mobile text-on-surface md:text-display-lg">{post.title}</h1>

        <div className="mb-8 font-mono text-label-sm text-on-surface-muted">
          <span>{date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 font-mono rounded-full bg-surface-container-high text-label-sm text-on-surface-muted">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: post.content || '' }}
        />
      </article>
    </div>
  )
}

export default BlogPost
