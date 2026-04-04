import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#0f0f1a]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-white font-bold text-xl tracking-tight hover:opacity-80 transition-opacity"
        >
          <span className="text-2xl">🎬</span>
          <span>
            Movi<span className="text-[#e94560]">Scope</span>
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-[#a0a0b0] hidden sm:block">
            Powered by TMDB
          </span>

          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#e94560] font-medium hover:underline"
          >
            TMDB ↗
          </a>
        </div>
      </div>
    </header>
  );
}
