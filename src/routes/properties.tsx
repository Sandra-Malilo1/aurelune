import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Grid2X2, List, MapPin, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard, SiteFrame } from "@/components/estate-site";
import { PROPERTY_MAX_PRICE, PROPERTY_MIN_PRICE, formatCompactPrice, properties } from "@/data/properties";

export const Route = createFileRoute("/properties")({
  validateSearch: (search: Record<string, unknown>) => ({
    ...(typeof search["q"] === "string" && search["q"].length ? { q: search["q"] } : {}),
    ...(typeof search["type"] === "string" && search["type"].length ? { type: search["type"] } : {}),
    ...(typeof search["max"] === "string" && search["max"].length ? { max: search["max"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Properties | ELORIA" },
      { name: "description", content: "Explore ELORIA's considered collection of distinctive homes and private residences." },
      { property: "og:title", content: "Properties | ELORIA" },
      { property: "og:description", content: "Explore ELORIA's considered collection of distinctive homes and private residences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const { q = "", type = "", max = "" } = Route.useSearch();
  const navigate = useNavigate();
  const [maxPrice, setMaxPrice] = useState(max ? Number(max) : PROPERTY_MAX_PRICE);
  const [minBeds, setMinBeds] = useState(0);
  const [minBaths, setMinBaths] = useState(0);
  const [minSqft, setMinSqft] = useState(0);
  const [features, setFeatures] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [showMap, setShowMap] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProperties = useMemo(() => {
    const filtered = properties.filter((property) => {
      const locationText = `${property.name} ${property.neighborhood} ${property.city} ${property.state}`.toLowerCase();
      return (!q || locationText.includes(q.toLowerCase()))
        && (!type || property.propertyType === type)
        && property.price <= maxPrice
        && property.bedrooms >= minBeds
        && property.bathrooms >= minBaths
        && property.sqft >= minSqft
        && features.every((feature) => property.features.includes(feature));
    });
    if (sort === "price-low") return filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") return filtered.sort((a, b) => b.price - a.price);
    if (sort === "size") return filtered.sort((a, b) => b.sqft - a.sqft);
    return filtered;
  }, [features, maxPrice, minBaths, minBeds, minSqft, q, sort, type]);

  const updateType = (value: string) => {
    navigate({ to: "/properties", search: { ...(q ? { q } : {}), ...(value ? { type: value } : {}), ...(max ? { max } : {}) } });
  };

  const toggleFeature = (feature: string) => {
    setFeatures((current) => current.includes(feature) ? current.filter((value) => value !== feature) : [...current, feature]);
  };

  const filters = (
    <div className="grid gap-6">
      <div>
        <div className="mb-2 flex items-center justify-between gap-3"><label htmlFor="max-price" className="text-sm font-medium">Maximum price</label><span className="text-xs text-gold">{formatCompactPrice(maxPrice)}</span></div>
        <input id="max-price" type="range" min={PROPERTY_MIN_PRICE} max={PROPERTY_MAX_PRICE} step={50_000} value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="w-full accent-primary" />
        <div className="mt-1 flex justify-between text-[0.65rem] text-muted-foreground"><span>{formatCompactPrice(PROPERTY_MIN_PRICE)}</span><span>{formatCompactPrice(PROPERTY_MAX_PRICE)}</span></div>
      </div>
      <div className="form-field">
        <label htmlFor="property-type">Property type</label>
        <select id="property-type" value={type} onChange={(event) => updateType(event.target.value)}><option value="">All types</option><option value="Coastal">Coastal</option><option value="Modern">Modern</option><option value="Estate">Estate</option><option value="Penthouse">Penthouse</option></select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="form-field"><label htmlFor="bedrooms">Beds · min</label><select id="bedrooms" value={minBeds} onChange={(event) => setMinBeds(Number(event.target.value))}><option value={0}>Any</option>{[2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count}+</option>)}</select></div>
        <div className="form-field"><label htmlFor="bathrooms">Baths · min</label><select id="bathrooms" value={minBaths} onChange={(event) => setMinBaths(Number(event.target.value))}><option value={0}>Any</option>{[2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count}+</option>)}</select></div>
      </div>
      <div className="form-field"><label htmlFor="min-sqft">Interior · minimum</label><select id="min-sqft" value={minSqft} onChange={(event) => setMinSqft(Number(event.target.value))}><option value={0}>Any size</option><option value={2000}>2,000+ sq ft</option><option value={3000}>3,000+ sq ft</option><option value={5000}>5,000+ sq ft</option></select></div>
      <fieldset className="grid gap-3"><legend className="mb-1 text-sm font-medium">Features</legend>{["Pool", "Waterfront", "Garden", "Fireplace"].map((feature) => <label key={feature} className="flex items-center gap-2 text-sm text-muted-foreground"><input type="checkbox" checked={features.includes(feature)} onChange={() => toggleFeature(feature)} className="size-4 accent-primary" />{feature}</label>)}</fieldset>
    </div>
  );

  return (
    <SiteFrame>
      <main className="min-h-screen pt-28 sm:pt-32">
        <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-gold">The ELORIA collection</p>
          <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div><h1 className="font-display text-5xl leading-none sm:text-6xl">Find your place.</h1><p className="mt-3 text-sm text-muted-foreground">A thoughtful selection of homes with a sense of belonging.</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" className="xl:hidden" onClick={() => setFiltersOpen(true)}><SlidersHorizontal className="size-4" />Filters</Button>
              <Button variant={showMap ? "default" : "outline"} onClick={() => setShowMap((current) => !current)}><MapPin className="size-4" />{showMap ? "Hide map" : "Map"}</Button>
              <div className="flex items-center border border-border">
                <Button variant={layout === "grid" ? "secondary" : "ghost"} size="icon" aria-label="Grid view" aria-pressed={layout === "grid"} onClick={() => setLayout("grid")}><Grid2X2 className="size-4" /></Button>
                <Button variant={layout === "list" ? "secondary" : "ghost"} size="icon" aria-label="List view" aria-pressed={layout === "list"} onClick={() => setLayout("list")}><List className="size-4" /></Button>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-20 sm:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:px-12">
          <aside className="hidden border-t border-border pt-5 xl:block">
            <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-2xl">Refine</h2><button className="text-xs text-muted-foreground underline-link" onClick={() => { setMaxPrice(PROPERTY_MAX_PRICE); setMinBeds(0); setMinBaths(0); setMinSqft(0); setFeatures([]); updateType(""); }}>Reset</button></div>
            {filters}
          </aside>
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
              <p className="text-sm"><span className="font-semibold">{filteredProperties.length}</span> residences <span className="text-muted-foreground">{q ? `near “${q}”` : "selected for you"}</span></p>
              <label className="flex items-center gap-3 text-xs text-muted-foreground" htmlFor="sort-listings">Sort by <select id="sort-listings" value={sort} onChange={(event) => setSort(event.target.value)} className="border-0 bg-transparent py-1 text-xs font-medium text-foreground outline-none"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="size">Largest first</option></select></label>
            </div>
            {showMap && <MapPreview properties={filteredProperties} />}
            {filteredProperties.length > 0 ? (
              <div className={`grid gap-x-6 gap-y-10 ${layout === "grid" ? "md:grid-cols-2 2xl:grid-cols-3" : "grid-cols-1"}`}>
                {filteredProperties.map((property) => <PropertyCard key={property.slug} property={property} layout={layout} />)}
              </div>
            ) : (
              <div className="border-y border-border py-20 text-center"><p className="font-display text-3xl">No homes found just yet.</p><p className="mt-2 text-sm text-muted-foreground">Try a nearby place or ease one of your filters.</p><Button variant="outline" className="mt-6" onClick={() => { setMaxPrice(PROPERTY_MAX_PRICE); setMinBeds(0); setMinBaths(0); setMinSqft(0); setFeatures([]); updateType(""); }}>Clear filters</Button></div>
            )}
          </div>
        </section>
      </main>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 bg-background p-5 pt-4 xl:hidden" role="dialog" aria-modal="true" aria-label="Property filters">
          <div className="mb-6 flex items-center justify-between border-b border-border pb-4"><h2 className="font-display text-3xl">Refine your search</h2><Button variant="ghost" size="icon" aria-label="Close filters" onClick={() => setFiltersOpen(false)}><X className="size-5" /></Button></div>
          <div className="max-h-[calc(100svh-150px)] overflow-y-auto pb-5">{filters}</div>
          <Button className="absolute inset-x-5 bottom-5" onClick={() => setFiltersOpen(false)}>Show {filteredProperties.length} homes</Button>
        </div>
      )}
    </SiteFrame>
  );
}

function MapPreview({ properties: items }: { properties: typeof properties }) {
  return (
    <div className="listing-map relative mb-8 h-[320px] overflow-hidden border border-border" role="img" aria-label="Illustrated map preview showing available residences">
      <span className="absolute left-[8%] top-[25%] h-24 w-1/3 rotate-12 border-b border-border/70" />
      <span className="absolute right-[5%] top-[48%] h-16 w-2/5 -rotate-12 border-t border-border/70" />
      <span className="absolute bottom-[10%] left-[36%] h-28 w-1/3 rotate-6 border-l border-border/70" />
      {items.slice(0, 6).map((property, index) => <span key={property.slug} className="map-pin" style={{ left: `${12 + (index * 14) % 76}%`, top: `${18 + (index * 21) % 62}%` }}>{formatCompactPrice(property.price)}</span>)}
    </div>
  );
}