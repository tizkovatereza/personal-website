"use client"

import { useEffect, useState } from 'react'
import { Heart, MessageCircle } from 'lucide-react'

interface WritingLikeCountProps {
  source: string
  slug?: string
  count?: number
}

export function WritingLikeCount({ source, slug, count }: WritingLikeCountProps) {
  const [nativeCount, setNativeCount] = useState<number | null>(null)
  const [loading, setLoading] = useState(Boolean(slug))

  useEffect(() => {
    if (!slug) return
    const controller = new AbortController()
    setLoading(true)
    setNativeCount(null)
    fetch(`/api/likes?slug=${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then(async (response) => response.ok ? response.json() : null)
      .then((data) => {
        if (!controller.signal.aborted && Number.isSafeInteger(data?.count) && data.count >= 0) {
          setNativeCount(data.count)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [slug])

  const value = slug ? nativeCount : count
  if (loading || value == null) return null
  const label = `${value} ${value === 1 ? 'like' : 'likes'}`

  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`${label} on ${source}`}>
      <Heart className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}

export function WritingCommentCount({ slug, count }: { slug?: string; count?: number }) {
  const [nativeCount, setNativeCount] = useState<number | null>(null)
  useEffect(() => {
    if (!slug) return
    const controller = new AbortController()
    fetch('/api/comments?slug=' + encodeURIComponent(slug), { signal: controller.signal })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (!controller.signal.aborted && Number.isSafeInteger(data?.count)) setNativeCount(data.count) })
      .catch(() => {})
    return () => controller.abort()
  }, [slug])
  const value = slug ? nativeCount : count
  if (value == null) return null
  return <span className="inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />{value} {value === 1 ? 'comment' : 'comments'}</span>
}
