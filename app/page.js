import HeroSection from "@/components/custom/Hero";
import { features } from "@/data/features";
import { Card, CardContent } from "@/components/ui/card";
import { howItWorks } from "@/data/howItWorks";
import { testimonial } from "@/data/testimonial";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "50+", label: "Industries Covered" },
  { value: "1000+", label: "Interview Questions" },
  { value: "97%", label: "Success Rate" },
  { value: "24/7", label: "AI Support" },
];

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mx-auto max-w-2xl text-center">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
      {eyebrow}
    </p>
    <h2 className="gradient-title mt-3 text-3xl md:text-4xl">{title}</h2>
    {description && (
      <p className="mt-4 text-muted-foreground">{description}</p>
    )}
  </div>
);

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />

      {/* Features */}
      <section id="features" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Features"
            title="Powerful Features for Your Career Growth"
            description="Everything you need to land the next role, from market insight to the final interview."
          />

          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="card-hover h-full gap-0 py-0">
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <span className="icon-tile">{feature.icon}</span>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-brand text-4xl font-bold tracking-tight md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="Four Simple Steps"
            description="Accelerate your career growth with a guided, AI-assisted workflow."
          />

          <ol className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* connecting line on large screens */}
            <div
              aria-hidden
              className="absolute left-0 right-0 top-6 hidden h-px bg-linear-to-r from-transparent via-border to-transparent lg:block"
            />
            {howItWorks.map((item, index) => (
              <li key={index} className="relative flex flex-col items-center text-center">
                <div className="relative flex size-12 items-center justify-center rounded-full border bg-background text-primary shadow-sm">
                  {item.icon}
                  <span className="bg-brand absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full text-[10px] font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y bg-muted/30 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Users Say"
          />

          <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonial.map((item, index) => (
              <Card key={index} className="card-hover h-full gap-0 py-0">
                <CardContent className="flex h-full flex-col gap-6 p-6">
                  <Quote className="size-6 text-primary/60" />
                  <p className="flex-1 leading-relaxed text-foreground/90">
                    {item.quote}
                  </p>
                  <div className="flex items-center gap-3 border-t pt-5">
                    <Image
                      className="size-11 rounded-full object-cover ring-2 ring-primary/20"
                      src={item.image2}
                      alt={item.author}
                      width={100}
                      height={100}
                    />
                    <div className="text-sm">
                      <p className="font-semibold">{item.author}</p>
                      <p className="text-muted-foreground">
                        {item.role} · {item.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Find answers to common questions about our platform."
          />

          <Accordion
            type="single"
            collapsible
            className="mt-12 rounded-xl border bg-card/50 px-6"
          >
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-base hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="bg-brand relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-16 text-center md:py-20">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(255,255,255,0.35),transparent_60%)]"
          />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              Ready to Accelerate Your Career?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-primary-foreground/75">
              Join thousands of professionals who are advancing their careers
              with Shinkai.
            </p>

            <Button
              asChild
              size="lg"
              className="mt-8 bg-background text-foreground shadow-lg hover:bg-background/90"
            >
              <Link href="/onboarding">
                Start Your Journey Today <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
