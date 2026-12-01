import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Compass, KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdvisorCards, Eyebrow, SiteFrame } from "@/components/estate-site";
import hillsideImage from "@/assets/property-hillside.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | ELORIA" },
      { name: "description", content: "Meet the people and principles behind ELORIA's thoughtful approach to finding home." },
      { property: "og:title", content: "Our Story | ELORIA" },
      { property: "og:description", content: "Meet the people and principles behind ELORIA's thoughtful approach to finding home." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteFrame>
      <main className="pt-28 sm:pt-32">
        <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-16 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:items-end lg:px-12 lg:pb-24">
          <div>
            <Eyebrow>Our point of view</Eyebrow>
            <h1 className="mt-4 font-display text-6xl leading-[0.92] sm:text-7xl">A home is more than an address.</h1>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted-foreground">ELORIA began with a simple belief: the search for home should feel as considered as the place itself. We pair a small, distinctive collection with people who listen first and guide with care.</p>
        </section>
        <section className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-20 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-12 lg:pb-28">
          <div className="aspect-[5/4] overflow-hidden bg-muted"><img src={hillsideImage} alt="Modern stone home opening onto a sunlit garden" width={1408} height={1008} className="size-full object-cover" /></div>
          <div className="md:pl-8">
            <p className="font-display text-3xl leading-tight sm:text-4xl">“The right place doesn't ask you to become someone else. It lets you arrive as you are.”</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-gold">The ELORIA principle</p>
            <p className="mt-8 text-sm leading-7 text-muted-foreground">We work across a select group of California and mountain communities. Our role is not to add noise, but to help you notice what feels right — and make the next step feel clear.</p>
          </div>
        </section>
        <section className="border-y border-border bg-secondary/60">
          <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <Eyebrow>What guides us</Eyebrow>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {[
                { icon: Compass, title: "A clear point of view", text: "We choose homes with a genuine sense of place, not simply a long list of features." },
                { icon: KeyRound, title: "Room to decide", text: "Our private viewings give you the time and space to understand how a home feels." },
                { icon: ShieldCheck, title: "Steady guidance", text: "We make each step understandable, with your priorities at the center." },
              ].map(({ icon: Icon, title, text }) => <article key={title} className="border-t border-border pt-5"><Icon className="size-5 text-gold" /><h2 className="mt-5 font-display text-3xl">{title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><Eyebrow>Meet the people</Eyebrow><h2 className="mt-3 font-display text-5xl">Good company, good counsel.</h2></div><p className="max-w-md text-sm leading-7 text-muted-foreground">A small team, with deep local knowledge and a thoughtful way of working.</p></div>
          <AdvisorCards />
        </section>
        <section className="bg-dark-section text-dark-section-foreground">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><div><Eyebrow>When it feels right</Eyebrow><p className="mt-2 font-display text-4xl">Let’s begin with a conversation.</p></div><Button asChild><a href="/contact">Get in touch <ArrowRight className="size-4" /></a></Button></div>
        </section>
      </main>
    </SiteFrame>
  );
}