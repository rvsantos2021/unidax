"use client"

import { useState, useEffect } from "react"

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const el = document.querySelector(".article-content") as HTMLElement | null
      if (!el) return
      const { top, height } = el.getBoundingClientRect()
      const pct = Math.min(Math.max(-top / (height - window.innerHeight), 0), 1)
      setProgress(pct * 100)
    }
    window.addEventListener("scroll", update, { passive: true })
    update()
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <div
      className="reading-progress"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  )
}
