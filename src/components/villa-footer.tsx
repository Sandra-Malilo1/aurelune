import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { EASE, PALETTE, PAD, display, toneVars, body } from "@/components/villa-theme";

const WORDMARK = Array.from("Villa CO.Kenya");

const EXPLORE = [
  { label: "Residences", to: "/properties" },
  { label: "Neighborhoods", to: "/neighborhoods" },
  { label: "About", to: "/about" },
  { label: "Our philosophy", to: "/about" },
] as const;

const SOCIALS = [
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "Email", icon: Mail, href: "mailto:hello@villacokenya.com" },
];

function ColumnLabel({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">{children}</p>
  );
}

export function VillaFooter() {
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        ...body,
        ...toneVars("dark"),
        background: PALETTE.night,
        color: PALETTE.bone,
      }}
    >
      <div className={`mx-auto max-w-[1600px] pt-24 lg:pt-32 ${PAD}`}>
        <div className="grid gap-16 lg:grid-cols-[1.5fr_0.8fr_1fr_0.9fr]">
          {/* Brand statement */}
          <div>
            <p style={display} className="max-w-md text-4xl leading-[1.1] sm:text-5xl">
              Considered homes, where timeless refinement meets{" "}
              <span className="italic text-[var(--accent)]">modern well-being.</span>
            </p>

            <Link
              to="/properties"
              className="group mt-10 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-[11px] font-semibold uppercase tracking-[0.22em]"
            >
              Explore residences
              <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <ColumnLabel>Explore</ColumnLabel>
            <ul className="mt-6 space-y-4">
              {EXPLORE.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-[15px] opacity-80 transition hover:opacity-100"
                  >
                    <span className="transition-transform duration-500 group-hover:translate-x-1">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div>
            <ColumnLabel>Visit</ColumnLabel>
            <ul className="mt-6 space-y-5 text-[15px] opacity-80">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-[var(--accent)]" />
                <span>
                  Nairobi, Kenya
                  <br />
                  <span className="text-sm opacity-70">Viewings by appointment</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-[var(--accent)]" />
                <a href="tel:+254700000000" className="transition hover:text-[var(--accent)]">
                  +254 700 000 000
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-[var(--accent)]" />
                <a href="mailto:hello@villacokenya.com" className="transition hover:text-[var(--accent)]">
                  hello@villacokenya.com
                </a>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <ColumnLabel>Follow</ColumnLabel>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-[var(--rule)] transition duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <p className="mt-8 text-sm leading-7 opacity-70">
              Quiet, considered news on new residences, before they reach the wider market.
            </p>
          </div>
        </div>
      </div>

      {/* Giant wordmark: letters rise into place as the footer enters */}
      <div className={`mx-auto mt-24 max-w-[1600px] overflow-hidden border-t border-[var(--rule)] pt-10 lg:mt-32 ${PAD}`}>
        <p
          aria-hidden="true"
          style={display}
          className="flex select-none justify-center whitespace-pre text-center text-[13.5vw] leading-[0.8] tracking-[-0.02em]"
        >
          {WORDMARK.map((letter, i) => (
            <span key={`${letter}-${i}`} className="inline-block overflow-hidden pb-[0.05em]">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 1.1, delay: i * 0.04, ease: EASE }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </p>
      </div>

      {/* Bottom bar */}
      <div
        className={`mx-auto flex max-w-[1600px] flex-col gap-5 py-8 text-xs opacity-70 md:flex-row md:items-center md:justify-between ${PAD}`}
      >
        <p>© {year} Villa CO.Kenya. All rights reserved.</p>

        <nav aria-label="Legal" className="flex flex-wrap gap-6">
          <a href="#" className="transition hover:text-[var(--accent)]">Privacy</a>
          <a href="#" className="transition hover:text-[var(--accent)]">Terms</a>
          <a href="#" className="transition hover:text-[var(--accent)]">Cookies</a>
        </nav>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="inline-flex items-center gap-2 self-start uppercase tracking-[0.18em] transition hover:text-[var(--accent)] md:self-auto"
        >
          Back to top
          <ArrowUpRight className="size-3.5 -rotate-45" />
        </button>
      </div>
    </footer>
  );
}