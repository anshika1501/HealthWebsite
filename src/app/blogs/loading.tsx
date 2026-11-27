export default function BlogsLoading() {
  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      {/* Header skeleton */}
      <div className="border-b border-[#E5EAE5] bg-[#EAF1EB]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 h-5 w-28 animate-pulse rounded-full bg-[#E5EAE5]" />
            <div className="mx-auto mb-3 h-10 w-64 animate-pulse rounded-xl bg-[#E5EAE5]" />
            <div className="mx-auto h-5 w-80 animate-pulse rounded-xl bg-[#E5EAE5]" />
          </div>
        </div>
      </div>

      {/* Blog grid skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Featured */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-[#E5EAE5] bg-white">
          <div className="h-64 w-full animate-pulse bg-[#EAF1EB]" />
          <div className="p-6 space-y-3">
            <div className="h-5 w-24 animate-pulse rounded-full bg-[#E5EAE5]" />
            <div className="h-7 w-3/4 animate-pulse rounded-xl bg-[#E5EAE5]" />
            <div className="h-4 w-full animate-pulse rounded bg-[#E5EAE5]" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-[#E5EAE5]" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-[#E5EAE5] bg-white"
            >
              <div className="aspect-[16/9] animate-pulse bg-[#EAF1EB]" />
              <div className="p-5 space-y-2">
                <div className="h-4 w-20 animate-pulse rounded-full bg-[#E5EAE5]" />
                <div className="h-5 w-full animate-pulse rounded bg-[#E5EAE5]" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-[#E5EAE5]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
