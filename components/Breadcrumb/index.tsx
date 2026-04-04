import Link from "next/link";

interface BreadcrumbProps {
  movie: string;
}

export default function Breadcrumb({ movie }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-2 text-sm text-[#a0a0b0] py-4 border-b border-white/5"
    >
      <Link href="/" className="hover:text-[#e94560] transition-colors">
        Home
      </Link>
      <span>/</span>
      <span className="text-white truncate max-w-50 sm:max-w-none">
        {movie}
      </span>
    </nav>
  );
}
