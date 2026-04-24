import { Link, useNavigate } from 'react-router-dom'

export default function Layout({ children }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-bg-base text-text-primary flex flex-col">

      <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-base/90 backdrop-blur-sm">
        <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg text-text-primary hover:text-accent transition-colors tracking-wide">
            shika
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/?focus=search')}
              className="text-text-secondary hover:text-text-primary transition-colors text-sm"
            >
              Search
            </button>
            <a
              href="/shika-notes.zip"
              download
              className="px-3 py-1.5 rounded-md border border-accent/40 text-accent hover:bg-accent/10 transition-colors text-sm"
            >
              Download
            </a>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-border-subtle py-6 text-center text-text-muted text-sm">
        <p>205 notes · Master's in AI/ML · Uni Freiburg</p>
      </footer>

    </div>
  )
}
