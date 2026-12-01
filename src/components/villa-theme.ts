export const PALETTE = {
  night: "#0a0d0b",
  ink: "#0f1411",
  forest: "#16211c",
  bone: "#f2ece1",
  clay: "#d9a27e",
  clayLight: "#e9c7a9",
  clayDeep: "#9a4f33",
  sage: "#8e9c88",
} as const;

export const DISPLAY = "'Cormorant Garamond', 'Times New Roman', serif";
export const BODY = "'Manrope', system-ui, -apple-system, sans-serif";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const PAD = "px-6 sm:px-10 lg:px-16";

/*
Plain object types instead of React's CSSProperties. CSSProperties includes
SVG properties such as `x` and `y`, which clash with Framer Motion's
`x` and `y` motion values when spread into a motion element's style.
*/
export type TextStyle = {
  fontFamily: string;
  fontWeight: number;
  letterSpacing: string;
};

export const display: TextStyle = {
  fontFamily: DISPLAY,
  fontWeight: 400,
  letterSpacing: "-0.012em",
};

export const body: { fontFamily: string } = {
  fontFamily: BODY,
};

export const TONES = {
  dark: {
    bg: PALETTE.forest,
    fg: PALETTE.bone,
    accent: PALETTE.clay,
    rule: "rgba(242, 236, 225, 0.16)",
  },
  light: {
    bg: PALETTE.bone,
    fg: PALETTE.ink,
    accent: PALETTE.clayDeep,
    rule: "rgba(15, 20, 17, 0.14)",
  },
} as const;

export type Tone = keyof typeof TONES;

export type ToneVars = {
  "--bg": string;
  "--fg": string;
  "--accent": string;
  "--rule": string;
};

/* Sets CSS variables for a tone. Children read them with var(--bg), var(--fg), var(--accent), var(--rule). */
export function toneVars(tone: Tone): ToneVars {
  const t = TONES[tone];
  return {
    "--bg": t.bg,
    "--fg": t.fg,
    "--accent": t.accent,
    "--rule": t.rule,
  };
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);