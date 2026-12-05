/**
 * Skeleton shown while a page's server data loads.
 */
const PageLoader = ({ title }) => {
  return (
    <div className="w-full space-y-8">
      <div className="space-y-3">
        {title ? (
          <h1 className="gradient-title text-3xl md:text-5xl">{title}</h1>
        ) : (
          <div className="h-10 w-72 animate-pulse rounded-lg bg-muted" />
        )}
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-muted" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-36 animate-pulse rounded-xl border bg-muted/50" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-xl border bg-muted/50" />
    </div>
  );
};

export default PageLoader;
