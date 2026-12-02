import { useMemo } from 'react'
import { getPosts } from '../lib/blogService'

export function useBlogPosts() {
  const posts = useMemo(() => getPosts(), [])

  return { posts, loading: false, error: null }
}
