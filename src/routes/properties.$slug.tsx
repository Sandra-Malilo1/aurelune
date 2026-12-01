import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, BedDouble, CalendarDays, MapPin, Ruler, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Eyebrow, FeaturedProperties, LocalPreviewNotice, PropertyCard, PropertyFacts, SiteFrame } from "@/components/estate-site";
import { formatPrice, properties } from "@/data/properties";

export const Route = createFileRoute("/properties/$slug")({
  head: ({ params }) => {
    const property = properties.find((item) => item.slug === params.slug);
    const title = property ? `${property.name} | ELORIA` : "Residence details | ELORIA";
    const description = property ? `${property.name}, a ${property.propertyType.toLowerCase()} residence in ${property.neighborhood}, offered at ${formatPrice(property.price)}.` : "Explore a residence from ELORIA’s considered collection.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: PropertyDetailPage,
});

function PropertyDetailPage() {
  const { slug } = Route.useParams();
  const property = properties.find((item) => item.slug === slug);
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast.success("Your viewing request is ready — it has not been sent or saved.");
  };

  if (!property) {
    return <SiteFrame><main className="mx-auto min-h-[70vh] max-w-4xl px-5 pb-20 pt-40 text-center"><Eyebrow>Residence unavailable</Eyebrow><h1 className="mt-3 font-display text-5xl">We couldn’t find that home.</h1><Button asChild variant="outline" className="mt-7"><Link to="/properties">Return to properties</Link></Button></main></SiteFrame>;
  }

  const mainImage = property.gallery[imageIndex] ?? property.image;

  return (
    <SiteFrame>
      <main className="pt-28 sm:pt-32">
        <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link to="/properties" className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground underline-link"><ArrowLeft className="size-4" /> All properties</Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><Eyebrow>{property.propertyType} residence · {property.neighborhood}</Eyebrow><h1 className="mt-2 font-display text-5xl leading-[0.96] sm:text-6xl">{property.name}</h1><p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4 text-gold" />{property.address}, {property.city}, {property.state}</p></div>
            <div className="flex flex-wrap items-center gap-4 lg:justify-end"><p className="font-display text-3xl text-gold">{formatPrice(property.price)}</p><Button asChild><a href="#inquiry"><CalendarDays className="size-4" />Schedule viewing</a></Button></div>
          </div>
          <div className="mt-8 grid gap-2 md:grid-cols-[1.65fr_0.8fr]">
            <Button variant="ghost" onClick={() => setLightboxOpen(true)} className="group relative h-auto overflow-hidden p-0 text-left">
              <img src={mainImage} alt={property.alt} width={1408} height={1008} className="aspect-[4/3] size-full object-cover transition-transform duration-700 group-hover:scale-[1.02] md:aspect-[1.55/1]" />
              <span className="absolute bottom-4 right-4 bg-background/95 px-3 py-2 text-xs text-foreground">View gallery</span>
            </Button>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {property.gallery.slice(1, 3).map((image, index) => <Button key={image} variant="ghost" onClick={() => { setImageIndex(index + 1); setLightboxOpen(true); }} className="h-auto overflow-hidden p-0"><img src={image} alt={`${property.name} gallery view ${index + 2}`} width={1408} height={1008} className="aspect-square size-full object-cover transition-transform duration-700 hover:scale-105 md:aspect-[2.4/1]" /></Button>)}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1280px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-12 lg:py-16">
          <div>
            <PropertyFacts property={property} />
            <div className="mt-10 grid gap-12 md:grid-cols-[0.75fr_1.25fr]">
              <div><Eyebrow>About the home</Eyebrow><h2 className="mt-3 font-display text-4xl">A place with room to breathe.</h2></div>
              <div><p className="text-sm leading-7 text-muted-foreground">{property.description}</p><p className="mt-4 text-sm leading-7 text-muted-foreground">Thoughtful proportions, enduring materials, and a close relationship to the landscape make this a home that feels settled from the moment you arrive.</p></div>
            </div>
            <div className="mt-12 border-t border-border pt-8"><Eyebrow>Details & amenities</Eyebrow><div className="mt-5 grid gap-3 sm:grid-cols-2">{property.features.map((feature) => <div key={feature} className="flex items-center gap-3 border-b border-border py-3 text-sm"><span className="size-1.5 rounded-full bg-gold" />{feature}</div>)}</div></div>
            <div className="mt-12 border-t border-border pt-8"><Eyebrow>Floor plan</Eyebrow><div className="mt-5 flex min-h-56 items-center justify-center border border-border bg-secondary/50"><div className="text-center"><Ruler className="mx-auto size-6 text-gold" /><p className="mt-3 font-display text-2xl">A considered layout</p><p className="mt-1 text-xs text-muted-foreground">Floor plan available upon request</p></div></div></div>
            <div className="mt-12 border-t border-border pt-8"><Eyebrow>In the neighborhood</Eyebrow><div className="listing-map relative mt-5 h-64 overflow-hidden border border-border" role="img" aria-label={`Illustrated map preview near ${property.neighborhood}`}><span className="map-pin left-[44%] top-[38%]"><MapPin className="size-4 text-gold" /></span><span className="absolute bottom-4 left-4 bg-background/90 px-3 py-2 text-xs">{property.neighborhood} · {property.city}</span></div></div>
          </div>

          <aside id="inquiry" className="h-fit border border-border bg-card p-5 sm:p-6 lg:sticky lg:top-28">
            <Eyebrow>Private viewing</Eyebrow><h2 className="mt-2 font-display text-3xl">Come see it for yourself.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">An advisor will help arrange a time that works for you.</p>
            <form onSubmit={submitInquiry} className="mt-6 grid gap-4">
              <div className="form-field"><label htmlFor="inquiry-name">Your name</label><input id="inquiry-name" name="name" autoComplete="name" required /></div>
              <div className="form-field"><label htmlFor="inquiry-email">Email address</label><input id="inquiry-email" name="email" type="email" autoComplete="email" required /></div>
              <div className="form-field"><label htmlFor="inquiry-phone">Phone (optional)</label><input id="inquiry-phone" name="phone" type="tel" autoComplete="tel" /></div>
              <div className="form-field"><label htmlFor="inquiry-date">Preferred date</label><input id="inquiry-date" name="date" type="date" /></div>
              <div className="form-field"><label htmlFor="inquiry-message">A note for our team</label><textarea id="inquiry-message" name="message" rows={3} placeholder="Tell us what would be helpful to know." /></div>
              <Button type="submit" className="w-full">Request a viewing <ArrowRight className="size-4" /></Button>
              <LocalPreviewNotice />
            </form>
          </aside>
        </section>

        <section className="border-t border-border bg-secondary/50">
          <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"><div className="mb-8 flex items-end justify-between"><div><Eyebrow>Keep looking</Eyebrow><h2 className="mt-2 font-display text-4xl">Similar residences</h2></div><Link to="/properties" className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] underline-link sm:flex">View collection <ArrowUpRight className="size-4" /></Link></div><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{properties.filter((item) => item.slug !== property.slug).slice(0, 3).map((item) => <PropertyCard key={item.slug} property={item} />)}</div></div>
        </section>
      </main>

      {lightboxOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-section/95 p-4" role="dialog" aria-modal="true" aria-label={`${property.name} photo gallery`} onClick={() => setLightboxOpen(false)}><Button variant="ghost" size="icon" aria-label="Close gallery" className="absolute right-4 top-4 text-dark-section-foreground" onClick={() => setLightboxOpen(false)}><X className="size-6" /></Button><Button variant="ghost" size="icon" aria-label="Previous photo" className="absolute left-2 text-dark-section-foreground sm:left-8" onClick={(event) => { event.stopPropagation(); setImageIndex((current) => (current + property.gallery.length - 1) % property.gallery.length); }}><ArrowLeft className="size-5" /></Button><img src={mainImage} alt={property.alt} width={1408} height={1008} className="max-h-[85svh] max-w-[92vw] object-contain" onClick={(event) => event.stopPropagation()} /><Button variant="ghost" size="icon" aria-label="Next photo" className="absolute right-2 text-dark-section-foreground sm:right-8" onClick={(event) => { event.stopPropagation(); setImageIndex((current) => (current + 1) % property.gallery.length); }}><ArrowRight className="size-5" /></Button><div className="absolute bottom-4 flex gap-2">{property.gallery.map((image, index) => <button key={image} onClick={(event) => { event.stopPropagation(); setImageIndex(index); }} aria-label={`Show photo ${index + 1}`} aria-pressed={index === imageIndex} className={`size-2 rounded-full ${index === imageIndex ? "bg-gold" : "bg-dark-section-foreground/45"}`} />)}</div></div>}
      <div className="sr-only"><BedDouble />{property.bedrooms} bedrooms</div>
    </SiteFrame>
  );
}