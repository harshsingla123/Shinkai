import { Button } from "@/components/ui/button";
import { ArrowLeft, Waves } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div className="grid-background" aria-hidden />

      <span className="icon-tile size-14">
        <Waves className="size-6" />
      </span>
      <h1 className="text-brand mt-6 text-8xl font-bold tracking-tighter md:text-9xl">
        404
      </h1>
      <h2 className="gradient-title mt-2 text-2xl md:text-3xl">
        Lost in the deep sea
      </h2>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <p className="mt-1 text-sm text-muted-foreground/80">
        Fun fact: Shinkai (深海) is Japanese for &quot;deep sea.&quot;
      </p>

      <Button asChild size="lg" className="mt-8">
        <Link href="/">
          <ArrowLeft /> Return Home
        </Link>
      </Button>
    </div>
  );
}
