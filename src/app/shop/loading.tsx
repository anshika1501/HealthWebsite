export default function ShopLoading() {
  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      {/* Header skeleton */}
      <div className="border-b border-[#E5EAE5] bg-[#EAF1EB]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 h-5 w-32 animate-pulse rounded-full bg-[#E5EAE5]" />
            <div className="mx-auto mb-3 h-10 w-72 animate-pulse rounded-xl bg-[#E5EAE5]" />
            <div className="mx-auto h-5 w-96 animate-pulse rounded-xl bg-[#E5EAE5]" />
          </div>
        </div>
      </div>

      {/* Product grid skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-[#E5EAE5] bg-white"
            >
              <div className="aspect-square animate-pulse bg-[#EAF1EB]" />
              <div className="p-4 space-y-2">
                <div className="h-4 w-20 animate-pulse rounded bg-[#E5EAE5]" />
                <div className="h-5 w-full animate-pulse rounded bg-[#E5EAE5]" />
                <div className="h-4 w-16 animate-pulse rounded bg-[#E5EAE5]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
