interface EmptyStateProps {
  query?: string;
}

export default function EmptyState({ query }: EmptyStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-24 gap-4 text-center"
    >
      <span className="text-6xl">🎬</span>
      <h3 className="text-xl font-semibold text-white">No movies found</h3>
      {query ? (
        <p className="text-[#a0a0b0] text-sm">
          No results for <strong className="text-white">"{query}"</strong>. Try
          a different search.
        </p>
      ) : (
        <p className="text-[#a0a0b0] text-sm">Try adjusting your filters.</p>
      )}
    </div>
  );
}
