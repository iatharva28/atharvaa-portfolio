export default function Loading() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-10 sm:py-14 md:py-16">
      {/* Hero skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center mb-16">
        <div className="lg:col-span-7 space-y-6 animate-pulse">
          <div className="h-4 w-48 bg-muted rounded" />
          <div className="h-12 w-3/4 bg-muted rounded" />
          <div className="h-8 w-1/2 bg-muted rounded" />
          <div className="h-6 w-5/6 bg-muted rounded" />
          <div className="space-y-3">
            <div className="h-10 w-32 bg-muted rounded" />
            <div className="h-10 w-32 bg-muted rounded" />
            <div className="h-10 w-32 bg-muted rounded" />
            <div className="h-10 w-32 bg-muted rounded" />
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="h-12 w-24 bg-muted rounded-lg" />
            <div className="h-12 w-24 bg-muted rounded-lg" />
            <div className="h-12 w-24 bg-muted rounded-lg" />
            <div className="h-12 w-24 bg-muted rounded-lg" />
          </div>
        </div>
        <div className="lg:col-span-5 animate-pulse">
          <div className="aspect-[580/580] w-full bg-muted rounded" />
        </div>
      </div>

      {/* Section skeletons */}
      <div className="space-y-16">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="animate-pulse space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="h-px w-5 bg-accent-warm/60" />
              <div className="h-4 w-20 bg-muted rounded" />
            </div>
            <div className="h-8 w-3/4 bg-muted rounded" />
            <div className="h-5 w-1/2 bg-muted rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className="space-y-4 p-6 bg-muted rounded-2xl">
                  <div className="h-6 w-24 bg-muted/50 rounded" />
                  <div className="space-y-2">
                    <div className="h-4 w-full bg-muted/50 rounded" />
                    <div className="h-4 w-3/4 bg-muted/50 rounded" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <div className="h-6 w-16 bg-muted/50 rounded-md" />
                    <div className="h-6 w-20 bg-muted/50 rounded-md" />
                    <div className="h-6 w-14 bg-muted/50 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}