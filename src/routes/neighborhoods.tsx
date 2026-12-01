import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SiteFrame } from "@/components/estate-site";
import { neighborhoods } from "@/data/neighborhoods";
import { properties } from "@/data/properties";

export const Route = createFileRoute("/neighborhoods")({
  head: () => ({
    meta: [
      { title: "Neighborhoods | ELORIA" },
      { name: "description", content: "Explore the places and neighborhoods that shape ELORIA's collection of distinctive homes." },
      { property: "og:title", content: "Neighborhoods | ELORIA" },
      { property: "og:description", content: "Explore the places and neighborhoods that shape ELORIA's collection of distinctive homes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NeighborhoodsPage,
});

function NeighborhoodsPage() {
  return (
    <SiteFrame>
      <main className="pt-28 sm:pt-32">
        <section className="mx-auto max-w-[1280px] px-5 pb-12 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-gold">Places with a point of view</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[0.98] sm:text-7xl">Neighborhoods to know by heart.</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">From the California coast to a mountain morning, each place has its own pace. These are a few we return to.</p>
        </section>
        <section className="mx-auto grid max-w-[1280px] gap-x-6 gap-y-12 px-5 pb-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
          {neighborhoods.map((place, index) => {
            const count = properties.filter((property) => property.neighborhood === place.name || property.city === place.name).length;
            return (
              <article key={place.name} className="group">
                <Link to="/properties" search={{ q: place.name }} className="relative block aspect-[4/5] overflow-hidden bg-muted">
                  <img src={place.image} alt={place.alt} loading="lazy" width={1408} height={1008} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 bg-background/95 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em]">{place.region}</span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-dark-section/85 to-transparent px-5 pb-5 pt-20 text-dark-section-foreground">
                    <div><p className="font-display text-3xl">{place.name}</p><p className="mt-1 text-xs text-dark-section-foreground/75">{count || index + 2} considered residences</p></div>
                    <ArrowUpRight className="mb-1 size-5" />
                  </div>
                </Link>
                <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">{place.detail}</p>
                <Link to="/properties" search={{ q: place.name }} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] underline-link">View homes <MapPin className="size-4 text-gold" /></Link>
              </article>
            );
          })}
        </section>
      </main>
    </SiteFrame>
  );
}