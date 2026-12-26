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
  const rows = 46;
  let dark = "";
  let light = "";
  for (let r = 0; r < rows; r++) {
    const t = r / (rows - 1); // 0 top -> 1 bottom
    // smooth fade: length and density fall off like a #3 -> #0 blend
    const ease = 1 - Math.pow(t, 1.6);
    const len = 3 + 30 * ease;
    const count = Math.round(8 + 34 * ease);
    const y = 14 + t * (H - 40);
    for (let i = 0; i < count; i++) {
      const x = (i + rand() * 0.9) * (W / count);
      const angle = -0.35 + rand() * 0.25; // hair grows at a slight angle
      const l = len * (0.7 + rand() * 0.5);
      const dx = Math.sin(angle) * l;
      const dy = -Math.cos(angle) * l;
      const seg = `M${x.toFixed(1)} ${(y + rand() * 8).toFixed(1)}l${dx.toFixed(1)} ${dy.toFixed(1)}`;
      if (rand() < 0.55) dark += seg;
      else light += seg;
    }
  }
  return { dark, light };
}

const strokes = buildStrokes();
const guards = ["#3", "#2", "#1", "#½", "#0"];

function Strokes({ tone }: { tone: "bone" | "cognac" }) {
  const a = tone === "bone" ? "hsl(40 30% 89% / 0.55)" : "hsl(25 50% 53%)";
  const b = tone === "bone" ? "hsl(40 30% 89% / 0.22)" : "hsl(25 50% 53% / 0.55)";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <path d={strokes.dark} stroke={a} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d={strokes.light} stroke={b} strokeWidth="1.1" strokeLinecap="round" fill="none" />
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
