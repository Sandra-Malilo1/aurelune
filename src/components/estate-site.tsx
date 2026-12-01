import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Heart,
  Menu,
  MoveRight,
  Ruler,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { properties, formatCompactPrice, formatPrice, type Property } from "@/data/properties";
import advisorsImage from "@/assets/eloria-advisors.jpg";

const navigation = [
  { label: "Properties", to: "/properties" as const },
  { label: "Neighborhoods", to: "/neighborhoods" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const isTransparent = transparent && !scrolled;

  return (
    <>
      <header className={`site-header fixed inset-x-0 top-0 z-40 ${isTransparent ? "site-header--transparent" : ""}`}>
        <div className="mx-auto grid h-[76px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12">
          <div className="flex items-center">
            <Button
              variant="ghost"
              className="header-menu -ml-3 gap-2 px-3 text-xs font-medium uppercase tracking-[0.12em]"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-4" />
              <span className="hidden sm:inline">Menu</span>
            </Button>
          </div>
          <Link to="/" className="font-display text-[1.65rem] font-semibold tracking-[0.08em]" aria-label="ELORIA home">
            ELORIA
          </Link>
          <div className="flex items-center justify-end gap-4 lg:gap-6">
            <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
              {navigation.map((item) => (
                <Link key={item.label} to={item.to} className="header-link underline-link text-xs font-medium">
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button asChild size="sm" className="header-cta hidden sm:inline-flex">
              <Link to="/contact">Book a viewing</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="header-menu xl:hidden"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-6 sm:px-12" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="flex h-14 items-center justify-between border-b border-border">
            <Link to="/" onClick={() => setMenuOpen(false)} className="font-display text-2xl font-semibold tracking-[0.08em]">
              ELORIA
            </Link>
            <Button variant="ghost" size="icon" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>
              <X className="size-5" />
            </Button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-4" aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl leading-tight text-foreground sm:text-7xl"
              >
                <span className="mr-4 align-middle font-sans text-xs text-gold">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-border pt-5 text-sm text-muted-foreground">Private homes. Thoughtfully found.</div>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast.success("Thank you — signups are not stored in this preview.");
  };

  return (
    <footer className="bg-dark-section text-dark-section-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-dark-section-foreground/20 pb-12 md:grid-cols-[1.2fr_1fr_1fr_1.4fr]">
          <div>
            <Link to="/" className="font-display text-3xl font-semibold tracking-[0.08em]">ELORIA</Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-dark-section-foreground/70">Distinctive homes, selected with care and shared with intention.</p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold">Explore</p>
            <div className="grid gap-3 text-sm text-dark-section-foreground/75">
              <Link to="/properties" className="underline-link w-fit">Properties</Link>
              <Link to="/neighborhoods" className="underline-link w-fit">Neighborhoods</Link>
              <Link to="/about" className="underline-link w-fit">Our story</Link>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold">Connect</p>
            <div className="grid gap-3 text-sm text-dark-section-foreground/75">
              <Link to="/contact" className="underline-link w-fit">Contact</Link>
              <a href="mailto:hello@eloria.example" className="underline-link w-fit">hello@eloria.example</a>
              <p>Los Angeles · California</p>
            </div>
          </div>
          <div>
            <p className="mb-3 font-display text-2xl">A quieter way to find home.</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input id="footer-email" name="email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 border-b border-dark-section-foreground/40 bg-transparent px-1 py-3 text-sm text-dark-section-foreground outline-none placeholder:text-dark-section-foreground/50 focus:border-gold" />
              <Button type="submit" variant="outline" size="icon" aria-label="Join the ELORIA newsletter" className="border-dark-section-foreground/40 bg-transparent text-dark-section-foreground hover:bg-dark-section-foreground/10">
                <ArrowRight className="size-4" />
              </Button>
            </form>
            <p className="mt-2 text-xs text-dark-section-foreground/50">A considered note, now and then.</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-dark-section-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ELORIA. A local preview with sample listings.</p>
          <p>Thoughtful homes. Personal guidance.</p>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children, transparentHeader = false }: { children: ReactNode; transparentHeader?: boolean }) {
  return (
    <>
      <SiteHeader transparent={transparentHeader} />
      {children}
      <SiteFooter />
    </>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.17em] text-gold ${className}`}>{children}</p>;
}

export function SectionIntro({
  label,
  title,
  description,
  className = "",
}: {
  label: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-3 font-display text-4xl leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">{title}</h2>
      {description && <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>}
    </div>
  );
}

export function PropertyCard({ property, layout = "grid" }: { property: Property; layout?: "grid" | "list" }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className={`property-card group ${layout === "list" ? "property-card--list" : ""}`}>
      <div className="property-card__image relative aspect-[4/3] overflow-hidden bg-muted">
        <Link to="/properties/$slug" params={{ slug: property.slug }} aria-label={`View ${property.name}`} className="block size-full">
          <img src={property.image} alt={property.alt} loading="lazy" width={1408} height={1008} className="size-full object-cover" />
        </Link>
        <span className="absolute left-3 top-3 bg-background/95 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-foreground">{property.propertyType}</span>
        <Button
          variant="outline"
          size="icon"
          aria-label={saved ? `Remove ${property.name} from saved homes` : `Save ${property.name}`}
          aria-pressed={saved}
          onClick={() => setSaved((current) => !current)}
          className="absolute right-3 top-3 border-background/70 bg-background/95 text-foreground hover:bg-background"
        >
          <Heart className={`size-4 ${saved ? "fill-primary text-primary" : ""}`} />
        </Button>
      </div>
      <div className="property-card__info pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <Link to="/properties/$slug" params={{ slug: property.slug }} className="font-display text-2xl leading-tight text-foreground underline-link">{property.name}</Link>
          <span className="font-display text-xl text-gold">{formatPrice(property.price)}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{property.address}, {property.city}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><BedDouble className="size-4" />{property.bedrooms} beds</span>
          <span className="inline-flex items-center gap-1.5"><Bath className="size-4" />{property.bathrooms} baths</span>
          <span className="inline-flex items-center gap-1.5"><Ruler className="size-4" />{property.sqft.toLocaleString()} sq ft</span>
        </div>
        <Link to="/properties/$slug" params={{ slug: property.slug }} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-foreground underline-link">
          View residence <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

export function PropertyFacts({ property }: { property: Property }) {
  const facts = [
    { label: "Bedrooms", value: String(property.bedrooms), icon: BedDouble },
    { label: "Bathrooms", value: String(property.bathrooms), icon: Bath },
    { label: "Interior", value: `${property.sqft.toLocaleString()} sq ft`, icon: Ruler },
    { label: "Lot", value: property.lot, icon: MoveRight },
  ];
  return (
    <div className="grid grid-cols-2 border-y border-border sm:grid-cols-4">
      {facts.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex items-start gap-3 border-b border-border py-5 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
          <Icon className="mt-0.5 size-4 text-gold" />
          <div><p className="text-[0.65rem] uppercase tracking-[0.13em] text-muted-foreground">{label}</p><p className="mt-1 text-sm font-medium text-foreground">{value}</p></div>
        </div>
      ))}
    </div>
  );
}

export const advisors = [
  { name: "Amelia Hart", role: "Principal · Coastal homes", position: "left", alt: "Amelia Hart, ELORIA property advisor" },
  { name: "Julian Mercer", role: "Senior advisor · Estates", position: "center", alt: "Julian Mercer, ELORIA property advisor" },
  { name: "Clara Bennett", role: "Advisor · Modern residences", position: "right", alt: "Clara Bennett, ELORIA property advisor" },
] as const;

export function AdvisorCards() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {advisors.map((advisor) => (
        <article key={advisor.name} className="group">
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img src={advisorsImage} alt={advisor.alt} loading="lazy" width={1920} height={640} className={`agent-photo size-full object-cover agent-photo--${advisor.position}`} />
          </div>
          <div className="flex items-center justify-between gap-3 border-b border-border py-4">
            <div><h3 className="font-display text-2xl">{advisor.name}</h3><p className="mt-1 text-xs text-muted-foreground">{advisor.role}</p></div>
            <Button asChild size="icon" variant="outline" aria-label={`Contact ${advisor.name}`}>
              <Link to="/contact"><ArrowUpRight className="size-4" /></Link>
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}

export function LocalPreviewNotice() {
  return <p className="text-xs leading-5 text-muted-foreground">This is a local preview. No message or email address is sent or saved.</p>;
}

export function ContactSuccess({ message }: { message: string }) {
  toast.success(message);
}

export function ArrowLink({ to, children }: { to: "/properties" | "/about" | "/contact" | "/neighborhoods"; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground underline-link">
      {children}<MoveRight className="size-4" />
    </Link>
  );
}

export function FeaturedProperties({ items = properties.slice(0, 3) }: { items?: Property[] }) {
  return <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">{items.map((property) => <PropertyCard key={property.slug} property={property} />)}</div>;
}