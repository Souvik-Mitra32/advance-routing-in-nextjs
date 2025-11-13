"use client"

export default function ErrorAnalyticsPage({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="card analytics error">
      {error.message}
      <button onClick={reset}>Try again</button>
    </div>
  )
}
