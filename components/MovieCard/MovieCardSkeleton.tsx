export default function MovieCardSkeleton() {
  return (
    <div className="flex flex-col rounded-xl overflow-hidden bg-[#1a1a2e] h-full">
      {/* Poster skeleton */}
      <div className="aspect-2/3 w-full bg-[#2a2a3e] animate-pulse" />

      {/* Info skeleton */}
      <div className="flex flex-col gap-2 p-3">
        <div className="h-4 bg-[#2a2a3e] rounded animate-pulse w-4/5" />
        <div className="h-3 bg-[#2a2a3e] rounded animate-pulse w-2/5" />
        <div className="h-3 bg-[#2a2a3e] rounded animate-pulse w-full" />
        <div className="h-3 bg-[#2a2a3e] rounded animate-pulse w-3/4" />
      </div>
    </div>
  );
}
