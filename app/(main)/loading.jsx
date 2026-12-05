import PageLoader from "@/components/custom/PageLoader";

// Shown immediately on navigation while a page's server data loads,
// so links respond at once instead of looking frozen.
export default function Loading() {
  return <PageLoader />;
}
