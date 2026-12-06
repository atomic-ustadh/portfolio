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
    <div className="min-h-screen pt-16 bg-surface">
      <SEO title={post.title} description={post.excerpt} />

      <header className="bg-accent text-on-accent">
        <div className="px-6 py-16 mx-auto max-w-container">
          <Link to="/blog" className="inline-block mb-10 font-mono tracking-wider uppercase transition-colors text-label-sm text-on-accent/70 duration-state hover:text-on-accent">
            ← Back to Blog
          </Link>

          <div className="max-w-3xl">
            <h1 className="mb-6 font-display text-display-lg-mobile text-on-accent md:text-display-lg">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono tracking-wider uppercase text-label-sm text-on-accent/80">
                {date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>

              {post.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 font-mono border rounded-full border-on-accent/30 text-label-sm text-on-accent">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <article className="max-w-5xl px-6 py-16 mx-auto">
        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: post.content || '' }}
        />
      </article>
    </div>
  )
}

export default BlogPost
