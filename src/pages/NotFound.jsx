import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <h1 className="text-xl font-semibold text-text-primary mb-2">Page not found</h1>
      <p className="text-text-muted text-sm mb-6">This path doesn't exist.</p>
      <Link to="/" className="text-accent hover:underline text-sm">← Back to home</Link>
    </div>
  )
}
