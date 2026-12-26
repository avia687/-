/**
 * The page's one effect: a field of hair strokes drawn as a skin fade.
 * Long and dense at the top, down to bare skin at the bottom. On scroll a
 * clipper line passes down the field and the strokes above it turn cognac.
 * Server-rendered SVG (no JS). Static mid-pass when motion is reduced or
 * scroll timelines are unsupported.
 */

const W = 600;
const H = 640;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildStrokes() {
  const rand = mulberry32(120);
  const rows = 58;
  let dark = "";
  let light = "";
  for (let r = 0; r < rows; r++) {
    const t = r / (rows - 1); // 0 top -> 1 bottom (neckline)
    // A #3 -> #0 blend: long and dense on top, stubble, then bare skin.
    const ease = Math.max(0, 1 - Math.pow(t, 1.35));
    const len = 2 + 16 * ease;
    const count = Math.round(6 + 64 * ease);
    const y = 18 + t * (H - 36);
    for (let i = 0; i < count; i++) {
      const x = (i + rand()) * (W / count);
      const angle = (rand() - 0.5) * 0.7; // hair falls every which way
      const l = len * (0.6 + rand() * 0.6);
      const dx = Math.sin(angle) * l;
      const dy = -Math.cos(angle) * l;
      const seg = `M${x.toFixed(0)} ${(y + rand() * 9).toFixed(0)}l${dx.toFixed(1)} ${dy.toFixed(1)}`;
      if (rand() < 0.6) dark += seg;
      else light += seg;
    }
  }
  return { dark, light };
}

const strokes = buildStrokes();
const guards = ["#3", "#2", "#1", "#½", "#0"];

/** Draws the stroke paths once; the cognac layer reuses them with <use>. */
function Strokes({ tone }: { tone: "bone" | "cognac" }) {
  const bone = tone === "bone";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden
      fill="none"
      strokeLinecap="round"
    >
      <g stroke={bone ? "hsl(40 30% 89% / 0.6)" : "hsl(25 50% 56%)"} strokeWidth="1.3">
        {bone ? <path id="ff-a" d={strokes.dark} /> : <use href="#ff-a" />}
      </g>
      <g stroke={bone ? "hsl(40 30% 89% / 0.25)" : "hsl(25 50% 53% / 0.6)"} strokeWidth="1">
        {bone ? <path id="ff-b" d={strokes.light} /> : <use href="#ff-b" />}
      </g>
    </svg>
  );
}

export function FadeField({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`fade-field ${className}`}
      aria-label="איור: מעבר פייד, משיער ארוך למעלה ועד עור חשוף למטה"
    >
      <div className="absolute inset-0">
        <Strokes tone="bone" />
      </div>
      <div className="cut-outer" aria-hidden>
        <div className="cut-inner">
          <Strokes tone="cognac" />
        </div>
      </div>
      <div className="clipper" aria-hidden />

      {/* Guard scale along the inline-start edge */}
      <ol
        className="pointer-events-none absolute inset-y-0 -start-9 flex flex-col justify-between py-2 text-[11px] text-muted-foreground sm:-start-11"
        aria-hidden
      >
        {guards.map((g) => (
          <li key={g} className="tnum flex items-center gap-1.5" dir="ltr">
            <span>{g}</span>
            <span className="h-px w-2 bg-foreground/30" />
          </li>
        ))}
      </ol>
    </figure>
  );
}
