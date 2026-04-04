"use client";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 text-center px-4">
      <span className="text-6xl">⚠️</span>
      <h2 className="text-2xl font-bold text-white">Something went wrong</h2>
      <p className="text-[#a0a0b0] text-sm max-w-md">
        {error.message ?? "Failed to load movies. Please try again."}
      </p>
      <button
        onClick={reset}
        className="px-6 py-2 bg-[#e94560] text-white rounded-lg font-semibold hover:bg-[#c73652] transition-colors"
      >
        Try again
      </button>
    </main>
  );
}
