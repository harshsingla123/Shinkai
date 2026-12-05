"use client";
import React, { useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  const router = useRouter();
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
      const scrollThreshold = 100; // Adjust this value as needed
      // toggle() only touches the element when the state actually changes
      imageElement.classList.toggle("scrolled", window.scrollY > scrollThreshold);
    };

    // passive: tells the browser this never blocks scrolling, so it can
    // scroll smoothly without waiting for the handler
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <section className="relative overflow-hidden">
      <div className="grid-background" aria-hidden />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-36 sm:px-6 md:pt-44 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary animate-in fade-in slide-in-from-bottom-2 duration-700">
          <Sparkles className="size-3.5" />
          AI-powered career companion
        </div>

        <h1 className="max-w-4xl text-center text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="gradient-title">Your AI Career Companion for </span>
          <span className="text-brand">Professional Success</span>
        </h1>

        <p className="mt-6 max-w-2xl text-center text-base text-muted-foreground md:text-lg animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Advance your career with personal guidance, interview prep, and
          AI-powered tools for job success.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Button
            onClick={() => {
              router.push("/onboarding");
            }}
            size="lg"
            className="px-8"
          >
            Get Started <ArrowRight />
          </Button>

          <Button
            onClick={() => router.push("/#features")}
            size="lg"
            variant="outline"
            className="px-8"
          >
            Learn More
          </Button>
        </div>

        <div className="hero-image-wrapper mt-16 w-full md:mt-20">
          <div ref={imageRef} className="hero-image relative mx-auto w-full max-w-5xl">
            {/* glow behind the banner */}
            <div
              aria-hidden
              className="bg-brand absolute -inset-x-8 -top-8 bottom-1/3 -z-10 rounded-[2rem] opacity-25 blur-3xl"
            />
            <div className="rounded-2xl border bg-card/60 p-2 shadow-2xl shadow-black/40 backdrop-blur">
              <Image
                priority
                src="/banner.jpeg"
                width={1280 * 2}
                height={720 * 2}
                // The banner is at most 64rem (1024px) wide; this lets phones
                // and laptops download a smaller copy instead of a 2560px one.
                sizes="(max-width: 1024px) 100vw, 1024px"
                alt="Shinkai dashboard preview"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
