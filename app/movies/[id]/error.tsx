"use client";

import Link from "next/link";

export default function Error() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4">
      <span className="text-6xl">🎬</span>
      <h2 className="text-2xl font-bold text-white">Movie not found</h2>
      <p className="text-[#a0a0b0] text-sm max-w-md">
        We couldn't find the movie you're looking for. It may have been removed
        or the link is incorrect.
      </p>
      <Link
        href="/"
        className="px-6 py-2 bg-[#e94560] text-white rounded-lg font-semibold hover:bg-[#c73652] transition-colors"
      >
        Back to Home
      </Link>
    </main>
  );
}
