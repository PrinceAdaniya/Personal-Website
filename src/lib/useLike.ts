import { useEffect, useState } from "react"

const STORAGE_KEY = "midnight-archive-likes"

function readLikes(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
  } catch {
    return {}
  }
}

export function useLike(slug: string) {
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    setLiked(Boolean(readLikes()[slug]))
  }, [slug])

  const toggle = () => {
    const likes = readLikes()
    likes[slug] = !likes[slug]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(likes))
    setLiked(likes[slug])
  }

  return { liked, toggle }
}
