"use client"

import { useEffect, useState } from "react"

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
          <div
            className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"
            style={{
              animation: "spin 1s linear infinite",
            }}
          ></div>
        </div>
        <p className="text-foreground text-lg font-mono">Loading Portfolio...</p>
        <div className="mt-4 w-64 h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-muted-foreground text-sm mt-2 font-mono">{progress}%</p>
      </div>
    </div>
  )
}
