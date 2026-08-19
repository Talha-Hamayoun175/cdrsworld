export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="h-10 w-48 animate-pulse rounded-md bg-surface-muted" />
      <div className="mt-6 h-24 w-full max-w-2xl animate-pulse rounded-md bg-surface-muted" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="h-64 animate-pulse rounded-lg bg-surface-muted" />
        <div className="h-64 animate-pulse rounded-lg bg-surface-muted" />
        <div className="h-64 animate-pulse rounded-lg bg-surface-muted" />
      </div>
    </div>
  );
}
