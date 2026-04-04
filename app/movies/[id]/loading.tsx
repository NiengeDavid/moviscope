export default function Loading() {
  return (
    <main>
      {/* Backdrop skeleton */}
      <div className="w-full h-[50vh] min-h-80 bg-[#1a1a2e] animate-pulse" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="h-8 w-24 bg-[#1a1a2e] rounded animate-pulse my-4" />

        <div className="flex flex-col md:flex-row gap-8 -mt-24 relative z-10 pb-16">
          {/* Poster skeleton */}
          <div className="w-48 md:w-64 aspect-2/3 rounded-xl bg-[#1a1a2e] animate-pulse shrink-0 mx-auto md:mx-0" />

          {/* Info skeleton */}
          <div className="flex flex-col gap-4 flex-1 pt-24 md:pt-0">
            <div className="h-10 bg-[#1a1a2e] rounded animate-pulse w-3/4" />
            <div className="h-4 bg-[#1a1a2e] rounded animate-pulse w-1/2" />
            <div className="h-4 bg-[#1a1a2e] rounded animate-pulse w-full" />
            <div className="h-4 bg-[#1a1a2e] rounded animate-pulse w-full" />
            <div className="h-4 bg-[#1a1a2e] rounded animate-pulse w-2/3" />
          </div>
        </div>
      </div>
    </main>
  );
}
