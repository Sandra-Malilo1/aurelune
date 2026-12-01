import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building,
  Building2,
  Compass,
  Cpu,
  Eye,
  Home,
  Landmark,
  Lock,
  Menu,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
  Waves,
  X,
} from "lucide-react";

import { toast } from "sonner";

import { EASE, PAD, formatPrice } from "@/components/villa-theme";
import { getCounts, getNeighborhoods, getProperties, getTestimonials } from "@/lib/estate-api";
import type { Neighborhood, Property, Testimonial } from "@/types/estate";

import heroImage from "@/assets/hero.jpg";

/*
 * YOUR OWN IMAGES
 * Every image you put in src/assets is picked up automatically. Name files to place them:
 *   *day*      -> hero in daylight        (e.g. hero-day.jpg)
 *   *night*    -> hero at night           (e.g. hero-night.jpg)
 *   *about*, *detail*, *vision*, *values*, *wellness* or *fitness*, *visit*
 *              -> the matching section
 * Any other image fills the remaining sections, and no image is reused while unused ones are left.
 */
const globbed = import.meta.glob("/src/assets/**/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const ASSETS = Object.entries(globbed).map(([path, url]) => ({
  name: (path.split("/").pop() ?? "").toLowerCase(),
  url,
}));

const findAsset = (keys: string[], skip: string[] = []) =>
  ASSETS.find((a) => keys.some((k) => a.name.includes(k)) && !skip.some((k) => a.name.includes(k)))?.url;

const DAY_IMAGE = findAsset(["day"], ["night"]) ?? heroImage;
const NIGHT_IMAGE = findAsset(["night"]) ?? DAY_IMAGE;

/* With one shared photo the night look is graded, keeping colour. With a real night photo no grading is applied. */
const NIGHT_FILTER = NIGHT_IMAGE === DAY_IMAGE ? "brightness(0.7) saturate(1.2) contrast(1.06)" : "none";

type Photos = {
  about: string;
  aboutDetail: string;
  vision: string;
  values: string;
  fitness: string;
  visit: string;
};

/* Falls back to the bundled photo if an image fails to load. */
const fallback = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = heroImage;
};

export const Route = createFileRoute("/")({
  loader: async () => {
    const [properties, neighborhoods, testimonials, counts] = await Promise.all([
      getProperties(),
      getNeighborhoods(),
      getTestimonials(),
      getCounts(),
    ]);

    return { properties, neighborhoods, testimonials, counts };
  },

  /* Reuse loader data for 5 minutes on revisits and keep it in memory for 30. */
  staleTime: 5 * 60_000,
  gcTime: 30 * 60_000,

  head: () => ({
    meta: [
      { title: "Aurelune | Homes in Nairobi, Kenya" },
      {
        name: "description",
        content: "Aurelune lists houses and apartments in Nairobi. Browse the homes and book a viewing.",
      },
      { property: "og:title", content: "Aurelune" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preload", as: "image", href: DAY_IMAGE },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@500;600&family=DM+Sans:wght@400;500;600&display=swap",
      },
    ],
  }),

  component: HomePage,
});

/* ------------------------------------------------------------------ */
/* Theme: navy, greige, white, light gray, charcoal                    */
/* ------------------------------------------------------------------ */

const NAVY = "#1E3A5F";
const GREIGE = "#CFC8BE";
const SMOKE = "#E5E7EB";
const CHARCOAL = "#374151";
const INK = "#14263D";
const BONE = "#F6F3EE";


const PAGE_BG = `linear-gradient(165deg, ${SMOKE} 0%, #DDD9D1 45%, ${GREIGE} 100%)`;

/* Soft colour behind the glass so the blur has something to refract. */
const PAGE_GLOW = [
  "radial-gradient(52% 42% at 90% 6%, rgba(30,58,95,0.34), transparent 70%)",
  "radial-gradient(42% 36% at 4% 34%, rgba(255,255,255,0.95), transparent 70%)",
  "radial-gradient(56% 46% at 94% 78%, rgba(30,58,95,0.24), transparent 70%)",
  "radial-gradient(40% 34% at 14% 96%, rgba(255,255,255,0.8), transparent 70%)",
].join(", ");

type Tone = "glass" | "navy";

const TONES: Record<Tone, Record<string, string>> = {
  glass: {
    "--fg": INK,
    "--muted": CHARCOAL,
    "--accent": NAVY,
    "--rule": "rgba(30,58,95,0.14)",
    "--glass": "rgba(255,255,255,0.5)",
    "--edge": "rgba(255,255,255,0.8)",
    "--chip": "rgba(255,255,255,0.6)",
    "--pill-bg": NAVY,
    "--pill-fg": "#FFFFFF",
  },
  navy: {
    "--fg": BONE,
    "--muted": "rgba(246,243,238,0.78)",
    "--accent": "#C3D3EA",
    "--rule": "rgba(255,255,255,0.18)",
    "--glass": "rgba(24,46,76,0.68)",
    "--edge": "rgba(255,255,255,0.16)",
    "--chip": "rgba(255,255,255,0.08)",
    "--pill-bg": BONE,
    "--pill-fg": NAVY,
  },
};

const display = {
  fontFamily: "'Manrope', system-ui, sans-serif",
  fontWeight: 500,
  letterSpacing: "-0.03em",
} as const;

const body = {
  fontFamily: "'DM Sans', system-ui, sans-serif",
} as const;

const CHIP =
  "rounded-2xl border border-[color:var(--edge)] bg-[color:var(--chip)] sm:backdrop-blur-xl";

const VALUES = [
  {
    title: "Room to rest",
    text: "A pool, a quiet studio and gardens you can walk through.",
    span: "lg:col-span-3",
  },
  {
    title: "Staff who help",
    text: "A small team on site when you need them, and out of the way when you don't.",
    span: "lg:col-span-3",
  },
  {
    title: "Built around light",
    text: "Windows face the way the sun moves, so rooms stay bright without getting hot.",
    span: "lg:col-span-2",
  },
  {
    title: "Easy on the land",
    text: "Shaded terraces and local plants keep houses cool without much air conditioning.",
    span: "lg:col-span-2",
  },
  {
    title: "Plain, solid design",
    text: "Local stone and timber, simple shapes, and nothing that will look dated in ten years.",
    span: "sm:col-span-2 lg:col-span-2",
  },
];

const AMENITIES = ["Swimming pool", "Quiet studio", "Gardens", "Walking trails"];

const CATEGORIES = [
  { icon: Home, label: "Villas" },
  { icon: Building2, label: "Penthouses" },
  { icon: Cpu, label: "Smart homes" },
  { icon: Waves, label: "Waterfront" },
  { icon: Building, label: "Apartments" },
  { icon: Landmark, label: "Commercial" },
];

const REASONS = [
  { icon: ShieldCheck, title: "Checked listings", text: "We visit each home and check the paperwork before it goes online." },
  { icon: Users, title: "Local advisors", text: "People who live in these neighborhoods and know the streets." },
  { icon: TrendingUp, title: "Honest numbers", text: "Straight answers on price, running costs and what a home could earn." },
  { icon: Eye, title: "Private viewings", text: "Visit in person, or take a video tour if you're abroad." },
  { icon: Lock, title: "Clear closings", text: "We walk you through every step from offer to keys." },
];

/*
 * SKY PLACEMENT (percent of the hero). Tune these to your photo:
 * sunX / sunY = where the light sits in your photo's sky, height = how far down the sky reaches.
 */
const SKY = { sunX: 72, sunY: 20, height: 38 };

const TIMES = [
  { label: "Morning", at: 0.12 },
  { label: "Midday", at: 0.38 },
  { label: "Golden hour", at: 0.62 },
  { label: "Night", at: 0.9 },
] as const;

const timeFor = (value: number) => {
  if (value < 0.25) return TIMES[0].label;
  if (value < 0.5) return TIMES[1].label;
  if (value < 0.75) return TIMES[2].label;
  return TIMES[3].label;
};

const SLOTS_MOBILE = [
  { left: "6%", width: "88%", top: "0%", height: "100%", opacity: 1, zIndex: 3 },
  { left: "100%", width: "88%", top: "6%", height: "88%", opacity: 0.5, zIndex: 2 },
  { left: "-94%", width: "88%", top: "6%", height: "88%", opacity: 0.5, zIndex: 1 },
];

const SLOTS = [
  { left: "31%", width: "38%", top: "0%", height: "100%", opacity: 1, zIndex: 3 },
  { left: "78%", width: "22%", top: "12%", height: "76%", opacity: 0.65, zIndex: 2 },
  { left: "0%", width: "22%", top: "12%", height: "76%", opacity: 0.65, zIndex: 1 },
];

/* Seeded so the sky is the same on every render: varied size, brightness and tint, denser toward the top. */
const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const STARS = (() => {
  const rand = mulberry32(7);
  return Array.from({ length: 120 }, () => {
    const big = rand() > 0.96;
    const tint = rand();
    return {
      x: rand() * 100,
      y: Math.pow(rand(), 1.5) * 100,
      size: big ? 1.8 + rand() * 1 : 0.6 + rand() * 0.9,
      o: 0.35 + rand() * 0.6,
      dur: 2.5 + rand() * 5,
      delay: rand() * 6,
      color: tint < 0.2 ? "#cfe0ff" : tint > 0.85 ? "#ffe9c8" : "#ffffff",
    };
  });
})();

const STARS_SMALL = STARS.slice(0, 45);

function HomePage() {
  const { properties, neighborhoods, testimonials, counts } = Route.useLoaderData();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  /*
   * Each section gets its own image: files named for a section first, then your other
   * assets, then neighborhood and property photos. Nothing repeats until they run out.
   */
  const photos = useMemo<Photos>(() => {
    const candidates = Array.from(
      new Set([
        ...ASSETS.map((a) => a.url),
        ...neighborhoods.map((n) => n.image),
        ...properties.map((p) => p.image),
      ]),
    ).filter((url) => url !== DAY_IMAGE && url !== NIGHT_IMAGE && url !== heroImage);

    const taken = new Set<string>();
    let spill = 0;
    const assign = (keys: string[]) => {
      const named = findAsset(keys);
      const choice =
        (named && !taken.has(named) ? named : undefined) ??
        candidates.find((url) => !taken.has(url)) ??
        candidates[spill++ % Math.max(candidates.length, 1)] ??
        heroImage;
      taken.add(choice);
      return choice;
    };

    return {
      about: assign(["about"]),
      aboutDetail: assign(["detail"]),
      vision: assign(["vision"]),
      values: assign(["values"]),
      fitness: assign(["wellness", "fitness", "amenit"]),
      visit: assign(["visit", "evening"]),
    };
  }, [properties, neighborhoods]);

  return (
    <div
      className="relative isolate min-h-svh overflow-x-clip"
      style={{
        ...body,
        color: INK,
        background: PAGE_BG,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ background: PAGE_GLOW }}
      />

      <motion.div
        aria-hidden="true"
        style={{ scaleX: bar, background: NAVY }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
      />

      <Nav />
      <main>
        <DayNightHero />
        <div className="mx-auto max-w-[1760px]">
        <Categories />
        <About photos={photos} />
        <ArchitecturalShowcase properties={properties} areas={counts.neighborhoodCount} />
        <Projects items={properties.slice(0, 3)} />
        <ResidenceIndex items={properties.slice(0, 6)} />
        <Vision photos={photos} />
        <Values photos={photos} />
        <Amenities photos={photos} />
        <WhyChoose />
        <NeighborhoodDrift items={neighborhoods} />
        <TestimonialSlider items={testimonials} />
        <Visit photos={photos} />
        </div>
      </main>
    </div>
  );
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/* ------------------------------------------------------------------ */
/* Shared UI                                                          */
/* ------------------------------------------------------------------ */

function Panel({
  children,
  className = "",
  id,
  tone = "glass",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: Tone;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  return (
    <motion.div
      ref={ref}
      id={id}
      className={`relative scroll-mt-24 overflow-hidden rounded-2xl border shadow-[0_24px_70px_-30px_rgba(20,38,61,0.45)] sm:rounded-3xl sm:backdrop-blur-2xl ${className}`}
      style={{
        ...TONES[tone],
        background: "var(--glass)",
        color: "var(--fg)",
        borderColor: "var(--edge)",
        ...(reduce || small ? {} : { scale }),
      }}
    >
      {children}
    </motion.div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--accent)]">
      <span className="h-px w-7 bg-[color:var(--accent)]" aria-hidden="true" />
      {children}
    </p>
  );
}

function Lines({
  lines,
  className = "",
}: {
  lines: { text: string; italic?: boolean }[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <h2 ref={ref} style={display} className={`leading-[1.08] ${className}`}>
      {lines.map((line, i) => (
        <span key={`${line.text}-${i}`} className="block overflow-hidden pb-[0.12em]">
          <motion.span
            className={`block ${line.italic ? "text-[color:var(--accent)]" : ""}`}
            initial={reduce ? false : { y: "110%" }}
            animate={inView || reduce ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 1.1, ease: EASE, delay: i * 0.1 }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

function FadeUp({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Callers pass their own positioning: "relative ..." for inline frames, "absolute inset-0 ..." for backgrounds. */
function Photo({
  src,
  alt,
  className,
  delay = 0,
  drift = 8,
}: {
  src: string;
  alt: string;
  className: string;
  delay?: number;
  drift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const small = useMediaQuery("(max-width: 767px)");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const travel = (drift / (100 + drift * 2)) * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);
  const shown = inView || Boolean(reduce);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: shown ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.3, ease: EASE, delay }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.25 }}
          animate={{ scale: shown ? 1 : 1.25 }}
          transition={{ duration: 1.6, ease: EASE, delay }}
        >
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
                    decoding="async"
            onError={fallback}
            className="absolute inset-x-0 w-full max-w-none object-cover"
            style={{
              top: `-${drift}%`,
              height: `${100 + drift * 2}%`,
              y: reduce || small ? 0 : y,
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function Pill({ children }: { children: string }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });

  return (
    <motion.span
      className="group relative inline-flex overflow-hidden rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] shadow-[0_10px_30px_-12px_rgba(20,38,61,0.6)]"
      style={{ x, y, background: "var(--pill-bg)", color: "var(--pill-fg)" }}
      whileTap={{ scale: 0.96 }}
      onMouseMove={(event: MouseEvent<HTMLSpanElement>) => {
        if (reduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.25);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 grid translate-y-full place-items-center transition-transform duration-500 ease-out group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </motion.span>
  );
}

function PillLink({ to, children }: { to: "/about" | "/properties" | "/neighborhoods"; children: string }) {
  return (
    <Link to={to} className="inline-block rounded-full">
      <Pill>{children}</Pill>
    </Link>
  );
}


/* ------------------------------------------------------------------ */
/* Navigation                                                         */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { to: "/properties", label: "Residences" },
  { to: "/neighborhoods", label: "Neighborhoods" },
  { to: "/about", label: "About" },
] as const;

function Nav() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* Slides away when scrolling down, returns when scrolling up. */
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > previous && y > 240 && !open);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-5"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 0.75rem)" }}
      initial={reduce ? false : { y: "-130%" }}
      animate={{ y: hidden ? "-130%" : "0%" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="relative w-full max-w-5xl">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-md transition-colors duration-500 sm:px-6"
          style={{
            ...TONES.navy,
            color: BONE,
            borderColor: "rgba(255,255,255,0.2)",
            background: scrolled ? "rgba(14,28,48,0.74)" : "rgba(255,255,255,0.08)",
            boxShadow: scrolled ? "0 18px 50px -24px rgba(0,0,0,0.6)" : "none",
          }}
        >
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            {/* Mark: a sun disc with a moon cut into it */}
            <span className="relative block size-6 overflow-hidden rounded-full bg-[color:var(--accent)]" aria-hidden="true">
              <span className="absolute -right-1.5 -top-1 block size-5 rounded-full" style={{ background: "#14263D" }} />
            </span>
            <span style={display} className="text-lg uppercase tracking-[0.3em]">
              Aurelune
            </span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] opacity-85 transition-opacity hover:opacity-100"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[color:var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#visit" className="hidden rounded-full md:inline-block">
              <Pill>Book a visit</Pill>
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full border border-white/25 md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl border border-white/20 p-3 backdrop-blur-2xl md:hidden"
              style={{ ...TONES.navy, background: "rgba(14,28,48,0.88)", color: BONE }}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {NAV_LINKS.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.08 + index * 0.06 }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    style={display}
                    className="flex items-center justify-between rounded-2xl px-4 py-4 text-2xl transition-colors hover:bg-white/10"
                  >
                    {item.label}
                    <ArrowUpRight className="size-4 opacity-60" />
                  </Link>
                </motion.div>
              ))}
              <a
                href="#visit"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-2xl bg-[color:var(--pill-bg)] px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--pill-fg)]"
              >
                Book a visit
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */

function DayNightHero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress: raw } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(raw, { stiffness: 80, damping: 26, mass: 0.6 });

  const [label, setLabel] = useState<string>(TIMES[0].label);
  const [night, setNight] = useState(false);
  const [ready, setReady] = useState(false);
  const dayRef = useRef<HTMLImageElement>(null);

  /* Reveal only once the photo is actually there. Covers cached images and a failed load. */
  useEffect(() => {
    const img = dayRef.current;
    if (img?.complete && img.naturalWidth > 0) setReady(true);
    const timer = window.setTimeout(() => setReady(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);
  const small = useMediaQuery("(max-width: 767px)");

  useMotionValueEvent(progress, "change", (value) => {
    setLabel(timeFor(value));
    setNight(value > 0.6);
  });

  /* Clicking a time of day scrolls the hero to that moment. */
  const seek = (at: number) => {
    const el = ref.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + range * at, behavior: reduce ? "auto" : "smooth" });
  };

  const dayOpacity = useTransform(progress, [0.62, 0.86], [1, 0]);
  const nightOpacity = useTransform(progress, [0.62, 0.86], [0, 1]);
  const scale = useTransform(progress, [0, 1], [1.02, 1.12]);

  const morningGlow = useTransform(progress, [0, 0.22, 0.35], [0.35, 0.15, 0]);
  const goldenHourGlow = useTransform(progress, [0.42, 0.6, 0.76], [0, 0.58, 0]);

  const nightTint = useTransform(progress, [0.66, 0.95], [0, 0.72]);
  const windowGlow = useTransform(progress, [0.76, 0.95], [0, 0.75]);
  const starsOpacity = useTransform(progress, [0.66, 0.9], [0, 1]);

  /* The light stays in one spot in the sky and only shifts a little, warming and growing toward sunset. */
  const sunTop = useTransform(
    progress,
    [0, 0.3, 0.62, 0.76],
    [`${SKY.sunY + 8}%`, `${SKY.sunY}%`, `${SKY.sunY + 5}%`, `${SKY.sunY + 11}%`],
  );
  const sunColor = useTransform(progress, [0, 0.3, 0.62, 0.76], ["#ffe1ae", "#fff6dc", "#ffb04f", "#ff7a3d"]);
  const sunScale = useTransform(progress, [0, 0.3, 0.62, 0.76], [0.9, 0.75, 1.1, 1.3]);
  const sunOpacity = useTransform(progress, [0, 0.64, 0.76], [0.9, 0.9, 0]);

  const titleY = useTransform(progress, [0, 0.32], ["0%", "-22%"]);
  const titleOpacity = useTransform(progress, [0, 0.28], [1, 0]);
  const titlePointer = useTransform(progress, (value) => (value < 0.24 ? "auto" : "none"));

  const goldenOpacity = useTransform(progress, [0.46, 0.56, 0.68, 0.76], [0, 1, 1, 0]);
  const goldenY = useTransform(progress, [0.46, 0.56, 0.68, 0.76], ["18px", "0px", "0px", "-18px"]);

  const lateOpacity = useTransform(progress, [0.76, 0.92], [0, 1]);
  const lateY = useTransform(progress, [0.76, 0.92], ["24px", "0px"]);
  const latePointer = useTransform(progress, (value) => (value > 0.8 ? "auto" : "none"));

  return (
    <div ref={ref} className="relative" style={{ height: reduce ? "100svh" : "400svh" }}>
      <div
        className="sticky top-0 h-[100svh] overflow-hidden"
        style={{ ...TONES.navy, background: "linear-gradient(180deg, #9db8d4 0%, #e6dccb 62%, #cfc8be 100%)", color: BONE }}
      >
        {/* Photography: day and night layers crossfade */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.1, opacity: 0 }}
          animate={{ scale: ready ? 1 : 1.1, opacity: ready ? 1 : 0 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <motion.img
            src={DAY_IMAGE}
            ref={dayRef}
            onLoad={() => setReady(true)}
            alt="Aurelune in daylight"
            fetchPriority="high"
            decoding="async"
            onError={fallback}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ scale, opacity: dayOpacity }}
          />
          <motion.img
            src={NIGHT_IMAGE}
            alt=""
            aria-hidden="true"
            onError={fallback}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="low"
            decoding="async"
            style={{ scale, opacity: nightOpacity, filter: NIGHT_FILTER }}
          />
        </motion.div>

        {ready && (
          <>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: morningGlow,
            background:
              "linear-gradient(180deg, rgba(255,214,165,0.45) 0%, rgba(255,235,205,0.12) 60%, transparent 100%)",
            mixBlendMode: "soft-light",
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: goldenHourGlow,
            background:
              "radial-gradient(circle at 75% 28%, rgba(255,186,92,0.52) 0%, rgba(235,126,56,0.28) 48%, rgba(72,38,24,0.18) 100%)",
            mixBlendMode: "screen",
          }}
        />

        {/* Night grading: deep blue multiplied over the photo, so colour is kept */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ opacity: nightTint, background: "#34479a", mixBlendMode: "multiply" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: windowGlow,
            background:
              "radial-gradient(60% 45% at 50% 100%, rgba(255,176,86,0.42) 0%, rgba(255,140,60,0.14) 55%, transparent 80%)",
            mixBlendMode: "screen",
          }}
        />

        {/* Sunlight: a soft glow blended into the sky, not a drawn disc */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            willChange: "transform, opacity",
            left: `${SKY.sunX}%`,
            top: sunTop,
            opacity: sunOpacity,
            scale: sunScale,
            x: "-50%",
            y: "-50%",
            mixBlendMode: "screen",
          }}
        >
          <motion.span className="block size-56 rounded-full opacity-50 blur-3xl" style={{ background: sunColor }} />
          <motion.span
            className="absolute left-1/2 top-1/2 block size-10 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[8px]"
            style={{ background: sunColor }}
          />
        </motion.div>

        {/* Stars: confined to the sky, fading out toward the horizon. Mounted only at night. */}
        {night && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
          style={{
            height: `${SKY.height}%`,
            opacity: starsOpacity,
            maskImage: "linear-gradient(180deg, #000 0%, #000 50%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 50%, transparent 100%)",
          }}
        >
          <style>{`
            @keyframes twinkle { 0%,100% { opacity: var(--o); } 50% { opacity: calc(var(--o) * 0.25); } }
          `}</style>

          {(small ? STARS_SMALL : STARS).map((star, index) => (
            <span
              key={index}
              className="absolute rounded-full"
              style={
                {
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: star.size,
                  height: star.size,
                  background: star.color,
                  opacity: star.o,
                  "--o": star.o,
                  animation: reduce ? undefined : `twinkle ${star.dur}s ease-in-out ${star.delay}s infinite`,
                } as CSSProperties
              }
            />
          ))}
        </motion.div>
        )}

        {/* Vignette: keeps the copy readable over every time of day */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        {/* Top meta row: place and current time of day */}
        <motion.div
          className={`absolute inset-x-0 top-24 flex items-center justify-between gap-6 sm:top-28 ${PAD}`}
          style={{ opacity: titleOpacity }}
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[color:var(--accent)]">
            Nairobi · Kenya
          </p>
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] opacity-90">
            <span className="size-1.5 rounded-full bg-[color:var(--accent)]" aria-hidden="true" />
            {label}
          </p>
        </motion.div>

        {/* Title block: headline on the left, glass note on the right, both resting on the same baseline */}
        <motion.div
          className={`absolute inset-x-0 bottom-20 flex flex-col sm:bottom-24 gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12 ${PAD}`}
          style={{ y: titleY, opacity: titleOpacity, pointerEvents: titlePointer }}
        >
          <div className="max-w-2xl">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
              className="mb-4 text-[10px] font-medium uppercase tracking-[0.26em] text-[color:var(--accent)]"
            >
              Aurelune · Homes in Nairobi
            </motion.p>

            <h1
              style={{ ...display, filter: "drop-shadow(0 2px 22px rgba(0,0,0,0.45))" }}
              className="text-3xl leading-[1.08] sm:text-5xl lg:text-[3.5rem]"
            >
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
                >
                  Aurelune
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block text-white/75"
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.52 }}
                >
                  Homes that follow the light
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            className="w-full max-w-sm rounded-2xl border border-white/25 bg-black/30 p-4 sm:bg-white/10 sm:p-5 [@media(max-height:600px)]:hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] sm:backdrop-blur-xl"
          >
            <p className="text-[13px] leading-6 text-white/90">
              Houses and apartments in Nairobi's calmer neighborhoods, designed around sun, shade and open space.
            </p>

            <div className="mt-5 flex items-center gap-5">
              <a href="#visit" className="inline-block rounded-full">
                <Pill>Book a visit</Pill>
              </a>
              <a
                href="#about"
                className="text-[10px] uppercase tracking-[0.2em] opacity-80 transition-opacity hover:opacity-100"
              >
                Discover
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Golden hour card */}
        <motion.div
          className={`pointer-events-none absolute inset-x-0 bottom-28 flex items-end justify-between ${PAD}`}
          style={{ opacity: goldenOpacity, y: goldenY }}
        >
          <div className="max-w-md rounded-2xl border border-white/20 bg-black/35 p-5 sm:bg-black/25 sm:backdrop-blur-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/80">
              5:45 pm · Late sun
            </p>
            <p style={display} className="mt-2 text-xl leading-snug text-white">
              Deep overhangs and stone terraces take the late sun without the glare.
            </p>
          </div>
        </motion.div>

        {/* Night statement */}
        <motion.div
          className="absolute inset-x-0 top-[28%] px-6 text-center sm:px-10"
          style={{ opacity: lateOpacity, y: lateY, pointerEvents: latePointer }}
        >
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--accent)]">
            After dark
          </p>
          <h2 style={display} className="mx-auto max-w-3xl text-3xl leading-[1.1] sm:text-4xl lg:text-5xl">
            Morning, noon and night,
            <br />
            <span className="text-white/75">it is a good place to be.</span>
          </h2>
          <div className="mt-7 flex justify-center">
            <PillLink to="/properties">See the homes</PillLink>
          </div>
        </motion.div>

        {/* Time-of-day navigation */}
        <div className={`absolute inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-10 ${PAD}`}>
          <div className="relative h-px bg-[#f2ece1]/20">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-left bg-[#f2ece1]"
              style={{ scaleX: progress }}
            />
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {TIMES.map(({ label: name, at }) => (
              <button
                key={name}
                type="button"
                onClick={() => seek(at)}
                aria-current={name === label ? "step" : undefined}
                className="py-2 text-left text-[9px] font-medium uppercase tracking-[0.12em] transition-opacity duration-500 sm:text-[10px] sm:tracking-[0.2em]"
                style={{ opacity: name === label ? 1 : 0.45 }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Property categories                                                */
/* ------------------------------------------------------------------ */

function Categories() {
  return (
    <Panel className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div className={`py-10 lg:py-12 ${PAD}`}>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Label>Property types</Label>
            <h2 style={display} className="mt-4 text-2xl sm:text-3xl">
              Browse by type of home
            </h2>
          </div>
          <PillLink to="/properties">All properties</PillLink>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map(({ icon: Icon, label }, index) => (
            <FadeUp key={label} delay={index * 0.06}>
              <Link
                to="/properties"
                className={`${CHIP} group flex flex-col items-center gap-3 px-3 py-6 text-center text-xs font-medium shadow-sm transition duration-500 hover:-translate-y-1.5 hover:bg-white/80`}
              >
                <span className="grid size-11 place-items-center rounded-full bg-[color:var(--pill-bg)] text-[color:var(--pill-fg)] transition-transform duration-500 group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                {label}
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                              */
/* ------------------------------------------------------------------ */

function About({ photos }: { photos: Photos }) {
  return (
    <Panel id="about" tone="navy" className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div className={`grid gap-10 py-14 lg:min-h-[68svh] lg:grid-cols-[1fr_1.05fr_0.85fr] lg:gap-12 lg:py-20 ${PAD}`}>
        <div className="flex flex-col">
          <Label>About Aurelune</Label>

          <Lines
            className="mt-5 text-3xl sm:text-4xl lg:text-5xl"
            lines={[{ text: "Simple design,", italic: true }, { text: "comfortable" }, { text: "living." }]}
          />

          <div className="mt-10 border-t border-[color:var(--rule)] pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">How we build</p>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              Stone floors, oak joinery and thick walls that keep the noise out.
            </p>
          </div>
        </div>

        <Photo
          src={photos.about}
          alt="Living room in an Aurelune home"
          className="relative aspect-[3/4] self-center rounded-xl lg:aspect-auto lg:h-[54svh]"
        />

        <div className="flex flex-col justify-between gap-8">
          <FadeUp>
            <p className="text-sm leading-7 text-[color:var(--muted)]">
              Aurelune homes are laid out around the sun. Living rooms get the morning, terraces get the evening, and bedrooms stay cool.
            </p>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
              We keep the list short so we can know every house well.
            </p>
            <div className="mt-7">
              <PillLink to="/about">Learn more</PillLink>
            </div>
          </FadeUp>

          <Photo
            src={photos.aboutDetail}
            alt="Bedroom in an Aurelune home"
            className="relative aspect-[4/3] rounded-xl"
            delay={0.2}
          />
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Numbers                                                            */
/* ------------------------------------------------------------------ */

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{value}</span>;
}

function ArchitecturalShowcase({ properties, areas }: { properties: Property[]; areas: number }) {
  const entry = [...properties].sort((a, b) => a.price - b.price)[0];

  const highlights = [
    {
      icon: Sun,
      metric: entry ? formatPrice(entry.price) : "$12,000,000",
      label: "Prices from",
      detail: "Move-in ready homes with private terraces.",
    },
    {
      icon: Compass,
      metric: <CountUp to={Math.max(properties.length, 1)} />,
      label: "Homes listed",
      detail: "Each one is placed to catch the breeze and stay private.",
    },
    {
      icon: Sparkles,
      metric: <CountUp to={Math.max(areas, 3)} />,
      label: "Neighborhoods",
      detail: "Coastal and hillside areas we know well.",
    },
  ];

  return (
    <Panel className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(60% 80% at 100% 0%, rgba(30,58,95,0.14), transparent 60%)",
        }}
      />

      <div className={`relative py-14 lg:py-20 ${PAD}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-[color:var(--rule)] pb-10 lg:flex-row lg:items-end">
          <div>
            <Label>In numbers</Label>
            <h3 style={display} className="mt-5 max-w-2xl text-2xl leading-[1.15] sm:text-3xl lg:text-4xl">
              A small collection, <span className="text-[color:var(--accent)]">built to last</span>, with prices stated openly.
            </h3>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[color:var(--muted)]">
            Every house follows the same few rules: natural materials, shade before air conditioning, and space to unwind.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeUp
                key={item.label}
                delay={index * 0.1}
                className={`${CHIP} flex flex-col justify-between p-6 shadow-sm transition-colors duration-300 hover:bg-white/80`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]">
                    {item.label}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-[color:var(--rule)]">
                    <Icon className="size-4 text-[color:var(--accent)]" />
                  </span>
                </div>

                <div className="mt-8">
                  <p style={display} className="text-3xl leading-none sm:text-4xl">
                    {item.metric}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{item.detail}</p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Projects: carousel of residences                                   */
/* ------------------------------------------------------------------ */

function Projects({ items }: { items: Property[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const isMobile = useMediaQuery("(max-width: 767px)");

  const count = items.length;
  const current = items[active];

  useEffect(() => {
    if (!inView || paused || reduce || count < 2) return;
    const timeout = window.setTimeout(() => {
      setActive((previous) => (previous + 1) % count);
    }, 4200);
    return () => window.clearTimeout(timeout);
  }, [active, count, inView, paused, reduce]);

  if (!current) return null;

  return (
    <Panel tone="navy" className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div
        ref={ref}
        className={`py-12 lg:py-16 ${PAD}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="flex items-end justify-between gap-6">
          <div>
            <Label>Featured homes</Label>
            <h2 style={display} className="mt-4 text-2xl sm:text-3xl">
              A few to start with
            </h2>
          </div>

          <div className="flex items-center gap-1">
            {items.map((property, index) => (
              <button
                key={property.slug}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show ${property.name}`}
                aria-pressed={index === active}
                className="relative px-3.5 py-3 text-xs transition-opacity"
                style={{ opacity: index === active ? 1 : 0.45 }}
              >
                ({index + 1})
                {index === active && (
                  <motion.span
                    layoutId="project-mark"
                    className="absolute inset-x-3.5 bottom-1 h-px bg-[color:var(--accent)]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="relative mt-8"
          style={{ touchAction: "pan-y" }}
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) < 50) return;
            setActive((previous) => (previous + (info.offset.x < 0 ? 1 : -1) + count) % count);
          }}
        >
          <div className="relative h-[52svh] min-h-[320px] md:h-[44svh] lg:h-[54svh]">
            {items.map((property, index) => {
              const slots = isMobile ? SLOTS_MOBILE : SLOTS;
              const slot = slots[(index - active + count) % count] ?? slots[0]!;

              return (
                <motion.button
                  key={property.slug}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => setActive(index)}
                  className="absolute overflow-hidden rounded-xl"
                  initial={false}
                  animate={slot}
                  transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
                >
                  <motion.img
                    src={property.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    animate={{ scale: index === active ? 1.02 : 1.2 }}
                    transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-[8%] z-10 text-center" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.h2
                key={current.slug}
                style={{ ...display, filter: "drop-shadow(0 6px 26px rgba(0,0,0,0.6))", color: BONE }}
                className="mx-auto max-w-3xl text-3xl leading-[1.08] sm:text-5xl lg:text-6xl"
              >
                {current.name.split(" ").map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="-my-[0.1em] mx-[0.12em] inline-block overflow-hidden py-[0.1em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={reduce ? false : { y: "120%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-120%" }}
                      transition={{ duration: 0.6, ease: EASE, delay: index * 0.06 }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </motion.h2>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-center gap-5 text-center sm:flex-row sm:gap-10 sm:text-left">
          <p className="text-sm leading-6 text-[color:var(--muted)]">
            {current.neighborhood}
            <br />
            <span className="text-[color:var(--accent)]">{formatPrice(current.price)}</span>
          </p>

          <Link to="/properties/$slug" params={{ slug: current.slug }} className="inline-block rounded-full">
            <Pill>Learn more</Pill>
          </Link>
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Residence index (glass panel with hover preview)                   */
/* ------------------------------------------------------------------ */

function ResidenceIndex({ items }: { items: Property[] }) {
  const reduce = useReducedMotion();
  const [hoverRaw, setHover] = useState<number | null>(null);
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const hover = canHover ? hoverRaw : null;

  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });

  return (
    <Panel className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div className={`py-14 lg:py-20 ${PAD}`}>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Label>Homes</Label>
            <Lines
              className="mt-5 text-3xl sm:text-4xl lg:text-5xl"
              lines={[{ text: "Find a home" }, { text: "that fits.", italic: true }]}
            />
          </div>
          <div>
            <PillLink to="/properties">See all homes</PillLink>
          </div>
        </div>

        <div
          className="relative mt-12"
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            x.set(event.clientX - rect.left);
            y.set(event.clientY - rect.top);
          }}
          onMouseLeave={() => setHover(null)}
        >
          {items.map((property, index) => (
            <FadeUp key={property.slug} delay={index * 0.05}>
              <Link
                to="/properties/$slug"
                params={{ slug: property.slug }}
                onMouseEnter={() => setHover(index)}
                onFocus={() => setHover(index)}
                onBlur={() => setHover(null)}
                className="group grid grid-cols-[56px_1fr_auto] items-center gap-4 border-t border-[color:var(--rule)] py-5 transition-opacity duration-500 sm:gap-6 lg:grid-cols-[48px_1.4fr_1fr_auto_auto] lg:py-6"
                style={{ opacity: hover === null || hover === index ? 1 : 0.35 }}
              >
                <img
                  src={property.image}
                  alt={property.alt}
                  loading="lazy"
                    decoding="async"
                  className="aspect-square w-full rounded-lg object-cover lg:hidden"
                />

                <span className="hidden text-xs opacity-50 lg:block">
                  ({String(index + 1).padStart(2, "0")})
                </span>

                <span>
                  <span
                    style={display}
                    className="block text-xl leading-none transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl lg:text-3xl"
                  >
                    {property.name}
                  </span>
                  <span className="mt-2 block text-xs text-[color:var(--muted)] lg:hidden">
                    {property.neighborhood} · {formatPrice(property.price)}
                  </span>
                </span>

                <span className="hidden text-sm text-[color:var(--muted)] lg:block">{property.neighborhood}</span>

                <span style={display} className="hidden text-xl lg:block">
                  {formatPrice(property.price)}
                </span>

                <span className="grid size-10 place-items-center rounded-full border border-[color:var(--rule)] bg-white/40 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </FadeUp>
          ))}

          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
              style={{ x, y }}
            >
              <motion.div
                className="relative -ml-24 -mt-32 h-64 w-48 overflow-hidden rounded-xl shadow-2xl"
                initial={false}
                animate={{
                  scale: hover === null ? 0.4 : 1,
                  opacity: hover === null ? 0 : 1,
                  rotate: hover === null ? -6 : 0,
                }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {items.map((property, index) => (
                  <img
                    key={property.slug}
                    src={property.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
                    style={{
                      opacity: hover === index ? 1 : 0,
                      transform: hover === index ? "scale(1)" : "scale(1.25)",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Vision (photo panel)                                               */
/* ------------------------------------------------------------------ */

function Vision({ photos }: { photos: Photos }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40]);

  return (
    <Panel tone="navy" className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <Photo
        src={photos.vision}
        alt="Interior with natural light"
        className="absolute inset-0 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(10,22,40,0.55), rgba(10,22,40,0.3) 45%, rgba(10,22,40,0.78))",
        }}
      />

      <div ref={ref} className={`relative flex min-h-[64svh] flex-col justify-between gap-10 py-12 ${PAD}`}>
        <div>
          <Label>What we think</Label>
          <p className="mt-4 max-w-md text-sm leading-7 text-[color:var(--muted)]">
            A house is where you rest, eat and spend time with people. It should work the way you live.
          </p>
        </div>

        <motion.div
          className="pointer-events-none relative lg:absolute lg:left-[30%] lg:top-[32%]"
          style={reduce ? {} : { x }}
        >
          <Lines
            className="text-3xl drop-shadow-[0_6px_26px_rgba(0,0,0,0.6)] sm:text-4xl lg:whitespace-nowrap lg:text-5xl"
            lines={[{ text: "A home should" }, { text: "feel like yours.", italic: true }]}
          />
        </motion.div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Values: glass bento grid over a photo                              */
/* ------------------------------------------------------------------ */

function Values({ photos }: { photos: Photos }) {
  const reduce = useReducedMotion();

  return (
    <Panel tone="navy" className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <Photo
        src={photos.values}
        alt="Garden and grounds at Aurelune"
        className="absolute inset-0 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(10,22,40,0.62), rgba(10,22,40,0.4) 50%, rgba(10,22,40,0.82))",
        }}
      />

      <div className={`relative py-14 lg:py-20 ${PAD}`}>
        <div className="mb-10 max-w-xl">
          <Label>What we care about</Label>
          <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
            Good materials, honest prices and rooms that feel calm. That is what we look for in every house.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {VALUES.map((value, index) => (
            <motion.article
              key={value.title}
              className={value.span}
              initial={reduce ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE, delay: index * 0.1 }}
            >
              <motion.div
                className="flex h-full min-h-[190px] flex-col justify-between rounded-2xl border border-white/20 bg-white/[0.12] p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)] sm:backdrop-blur-xl transition-colors duration-500 hover:bg-white/[0.18]"
                whileHover={reduce ? {} : { y: -6 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)]">
                  ({index + 1})
                </span>

                <div>
                  <h3 style={display} className="text-2xl leading-tight">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{value.text}</p>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Amenities (glass split layout)                                     */
/* ------------------------------------------------------------------ */

function Amenities({ photos }: { photos: Photos }) {
  return (
    <Panel className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div className={`grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20 ${PAD}`}>
        <div>
          <Label>Amenities</Label>

          <Lines
            className="mt-5 text-3xl sm:text-4xl lg:text-5xl"
            lines={[{ text: "Space to" }, { text: "switch off.", italic: true }]}
          />

          <p className="mt-6 max-w-md text-sm leading-7 text-[color:var(--muted)]">
            Swim, stretch or walk the grounds. The shared spaces are there to help you slow down.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-x-8">
            {AMENITIES.map((item, index) => (
              <FadeUp
                key={item}
                delay={index * 0.08}
                className="flex items-center border-t border-[color:var(--rule)] py-3.5 text-sm font-medium"
              >
                <span className="text-[color:var(--accent)]">0{index + 1}</span>
                <span className="ml-4">{item}</span>
              </FadeUp>
            ))}
          </div>

          <div className="mt-8">
            <PillLink to="/about">Learn more</PillLink>
          </div>
        </div>

        <Photo
          src={photos.fitness}
          alt="Studio at Aurelune"
          className="relative h-[44svh] w-full rounded-xl lg:h-[60svh]"
        />
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose us                                                      */
/* ------------------------------------------------------------------ */

function WhyChoose() {
  return (
    <Panel tone="navy" className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(50% 90% at 0% 100%, rgba(120,160,220,0.18), transparent 65%)",
        }}
      />

      <div className={`relative py-12 lg:py-16 ${PAD}`}>
        <div className="mb-10 text-center">
          <div className="flex justify-center">
            <Label>Why Aurelune</Label>
          </div>
          <h2 style={display} className="mt-4 text-2xl sm:text-3xl lg:text-4xl">
            Buying is easier with help
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map(({ icon: Icon, title, text }, index) => (
            <FadeUp
              key={title}
              delay={index * 0.07}
              className={index === REASONS.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <div className={`${CHIP} h-full p-5 text-center transition-colors duration-500 hover:bg-white/[0.14]`}>
                <span className="mx-auto grid size-11 place-items-center rounded-full border border-[color:var(--rule)] text-[color:var(--accent)]">
                  <Icon className="size-5" />
                </span>
                <h3 style={display} className="mt-4 text-lg leading-tight">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-[color:var(--muted)]">{text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Neighborhoods: two counter-moving rows                             */
/* ------------------------------------------------------------------ */

function NeighborhoodDrift({ items }: { items: Neighborhood[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24 });
  const forward = useTransform(smooth, [0, 1], ["0%", "-28%"]);
  const backward = useTransform(smooth, [0, 1], ["-28%", "0%"]);

  if (items.length === 0) return null;

  const row = Array.from({ length: Math.max(10, items.length * 2) }, (_, index) => index);

  return (
    <Panel className="mx-3 mt-3 sm:mx-5 lg:mx-8">
      <div ref={ref} className={`py-14 lg:py-20 ${PAD}`}>
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Label>Neighborhoods</Label>
            <Lines
              className="mt-5 text-3xl sm:text-4xl lg:text-5xl"
              lines={[{ text: "Where do you" }, { text: "want to live?", italic: true }]}
            />
          </div>
          <div>
            <PillLink to="/neighborhoods">All neighborhoods</PillLink>
          </div>
        </div>

        {[0, 1].map((rowIndex) => (
          <div key={rowIndex} className="overflow-hidden">
            <motion.div
              className="mb-4 flex w-max gap-4"
              style={reduce ? {} : { x: rowIndex === 0 ? forward : backward }}
            >
              {row.map((index) => {
                const itemIndex = (index + rowIndex * 2) % items.length;
                const neighborhood = items[itemIndex]!;
                const primary = rowIndex === 0 && index < items.length;

                return (
                  <Link
                    key={index}
                    to="/neighborhoods"
                    tabIndex={primary ? 0 : -1}
                    aria-hidden={primary ? undefined : true}
                    className="group relative block h-48 w-[66vw] shrink-0 overflow-hidden rounded-xl border border-white/60 shadow-lg sm:h-60 sm:w-[320px]"
                  >
                    <img
                      src={neighborhood.image}
                      alt={neighborhood.alt}
                      loading="lazy"
                    decoding="async"
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-transparent to-transparent" />
                    <span
                      style={display}
                      className="absolute inset-x-3 bottom-3 rounded-lg border border-white/20 bg-black/25 px-4 py-2.5 text-xl text-white sm:bg-white/10 sm:backdrop-blur-md"
                    >
                      {neighborhood.name}
                    </span>
                  </Link>
                );
              })}
            </motion.div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                       */
/* ------------------------------------------------------------------ */

function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  const current = items[index];
  if (!current) return null;

  const go = (step: number) => {
    setIndex((previous) => (previous + step + items.length) % items.length);
  };

  return (
    <Panel tone="navy" className="mx-3 my-3 sm:mx-5 lg:mx-8">
      <div className={`py-14 text-center lg:py-20 ${PAD}`}>
        <div className="flex justify-center">
          <Label>What owners say</Label>
        </div>

        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mt-8 max-w-3xl"
          >
            <blockquote style={display} className="text-2xl leading-snug sm:text-3xl lg:text-4xl">
              “{current.quote}”
            </blockquote>

            <figcaption className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
              {current.name} · {current.home}
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        {items.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            {[
              { step: -1, label: "Previous testimonial", Icon: ArrowLeft },
              { step: 1, label: "Next testimonial", Icon: ArrowRight },
            ].map(({ step, label, Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => go(step)}
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-[color:var(--rule)] bg-white/5 transition-colors hover:bg-[color:var(--pill-bg)] hover:text-[color:var(--pill-fg)]"
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
        )}
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Visit (photo panel with form)                                      */
/* ------------------------------------------------------------------ */

function Visit({ photos }: { photos: Photos }) {
  const [email, setEmail] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEmail("");
    toast.success("Thank you. This preview does not save signups.");
  };

  return (
    <Panel id="visit" tone="navy" className="mx-3 mb-3 sm:mx-5 lg:mx-8">
      <Photo
        src={photos.visit}
        alt="Aurelune at dusk"
        className="absolute inset-0 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(10,22,40,0.72), rgba(10,22,40,0.52) 50%, rgba(10,22,40,0.86))",
        }}
      />

      <div className={`relative flex flex-col justify-between gap-12 py-14 lg:py-20 ${PAD}`}>
        <div>
          <Label>Book a visit</Label>
          <Lines
            className="mt-5 text-3xl sm:text-4xl lg:text-5xl"
            lines={[{ text: "Come and" }, { text: "see it.", italic: true }]}
          />
          <p className="mt-6 max-w-md text-sm leading-7 text-[color:var(--muted)]">
            Leave your email and we will send new listings and help set up a viewing.
          </p>
        </div>

        <FadeUp className="max-w-xl">
          <form
            onSubmit={submit}
            className="flex flex-col gap-4 rounded-2xl border border-white/20 bg-black/30 p-4 sm:bg-white/10 sm:backdrop-blur-xl sm:flex-row sm:items-end sm:p-5"
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor="private-email"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70"
              >
                Email address
              </label>
              <input
                id="private-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                className="w-full min-w-0 border-b border-[#f2ece1]/30 bg-transparent py-2.5 text-sm text-[#f2ece1] outline-none transition-colors placeholder:text-[#f2ece1]/50 focus:border-white"
              />
            </div>

            <button type="submit" className="group inline-block rounded-full">
              <Pill>Get in touch</Pill>
            </button>
          </form>

          <p className="mt-4 text-xs opacity-55">No messages are sent from this preview.</p>
        </FadeUp>
      </div>
    </Panel>
  );
}