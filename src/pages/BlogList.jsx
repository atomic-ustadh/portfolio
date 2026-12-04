import { useState } from 'react'
import { useBlogPosts } from '../hooks/useBlogPosts'
import BlogCard from '../components/BlogCard'
import SEO from '../components/SEO'

function BlogList() {
  const [selectedTag, setSelectedTag] = useState(null)
  const [page, setPage] = useState(1)
  const { posts, loading, error } = useBlogPosts()
  const perPage = 9

  const allTags = [...new Set(posts.flatMap((p) => p.tags || []))]

  const filteredPosts = selectedTag
    ? posts.filter((p) => p.tags?.includes(selectedTag))
    : posts

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage))
  const paginatedPosts = filteredPosts.slice((page - 1) * perPage, page * perPage)

  function handleTagChange(tag) {
    setSelectedTag(tag)
    setPage(1)
  }

  if (loading) return <div className="pt-32 text-center text-on-surface-muted">Loading...</div>
  if (error) return <div className="pt-32 text-center text-on-surface-muted">Error: {error}</div>

  return (
    <div className="min-h-screen pt-24 pb-12 bg-surface">
      <div
        className="fixed inset-0 z-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: "url(/images/my_profile_e.png)" }}
      >
        <div className="absolute inset-0 bg-surface/80" />
      </div>

      <SEO title="Blog" description="Read technical articles and tutorials by atomicustadh" />
      <div className="relative z-10 max-w-container px-6 mx-auto">
        <h1 className="mb-2 font-display text-headline-lg-mobile text-center text-on-surface md:text-headline-lg">Blog</h1>
        <p className="mb-2 text-center font-mono text-label-sm uppercase tracking-[0.2em] text-on-surface-muted">Articles  ||  Journal Publications  ||  Tutorials</p>
            <br /> <br />
        {allTags.length > 0 && (
          <div className="flex justify-center mb-6 space-x-4">
            <h4 className="mb-2 text-title-md text-on-surface">Select Tags</h4>
            <select
              value={selectedTag ?? ''}
              onChange={(e) => handleTagChange(e.target.value || null)}
              className="px-3 py-2 border rounded border-outline bg-surface-container font-mono text-label-sm text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="">All</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        )}

        {paginatedPosts.length === 0 ? (
          <p className="text-center text-on-surface-muted">No posts yet.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 font-mono transition-colors rounded-full bg-surface-container text-label-sm text-on-surface duration-state hover:bg-surface-container-high disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="font-mono text-label-sm text-on-surface-muted">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 font-mono transition-colors rounded-full bg-surface-container text-label-sm text-on-surface duration-state hover:bg-surface-container-high disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default BlogList
