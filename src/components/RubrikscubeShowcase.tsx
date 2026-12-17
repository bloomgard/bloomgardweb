import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { RUBRIKSCUBE_URL } from "@/lib/divisions";

const features = [
  "Criteria, performance levels and progress as three axes of one cube",
  "Every grade stays tied to the rubric version that produced it",
  "A student's growth drawn as a 3D line graph you can rotate and read",
];

// Illustration geometry: each assessment is a layer of criteria × levels, older layers in front.
const CRITERIA = ["Thesis", "Evidence", "Writing"];
const LEVELS = ["Exemplary", "Proficient", "Developing", "Beginning"];
const CELL_W = 60;
const CELL_H = 30;
const SHIFT = 38; // each later assessment sits up and to the right
const ORIGIN = { x: 86, y: 96 };
// Where one student's Thesis grade landed in each assessment (row index into LEVELS).
const PATH = [2, 1, 0];
const LAYERS = ["Essay 1", "Essay 2", "Case study"];
const GRID_W = CRITERIA.length * CELL_W - 4;
const GRID_H = LEVELS.length * CELL_H - 4;

const cellAt = (layer: number, col: number, row: number) => ({
  x: ORIGIN.x + col * CELL_W + layer * SHIFT,
  y: ORIGIN.y + row * CELL_H - layer * SHIFT,
});

function CubeIllustration() {
  const last = LAYERS.length - 1;
  const centres = PATH.map((row, layer) => {
    const c = cellAt(layer, 0, row);
    return { x: c.x + (CELL_W - 4) / 2, y: c.y + (CELL_H - 4) / 2 };
  });
  const corners = [
    [0, 0],
    [GRID_W, 0],
    [0, GRID_H],
    [GRID_W, GRID_H],
  ];

  return (
    <svg
      viewBox="0 0 420 300"
      className="h-auto w-full"
      role="img"
      aria-label="Three rubric grids stacked as layers of a cube, with one student's Thesis grade climbing from Developing to Exemplary"
    >
      {/* Cube edges joining the first and last assessment */}
      {corners.map(([dx, dy]) => (
        <line
          key={`${dx}-${dy}`}
          x1={ORIGIN.x + dx}
          y1={ORIGIN.y + dy}
          x2={ORIGIN.x + dx + last * SHIFT}
          y2={ORIGIN.y + dy - last * SHIFT}
          stroke="#c9d3f5"
          strokeDasharray="3 4"
        />
      ))}

      {/* Back to front: later assessments are outlines, the first is solid. */}
      {[2, 1, 0].map((layer) => (
        <g key={layer}>
          {LEVELS.map((_, row) =>
            CRITERIA.map((__, col) => {
              const { x, y } = cellAt(layer, col, row);
              const hit = col === 0 && PATH[layer] === row;
              const front = layer === 0;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width={CELL_W - 4}
                  height={CELL_H - 4}
                  rx={4}
                  fill={hit ? "#15120e" : front ? "#ffffff" : "none"}
                  fillOpacity={hit && !front ? 0.85 : 1}
                  stroke={hit ? "#15120e" : "#c9d3f5"}
                  strokeOpacity={front || hit ? 1 : 0.7}
                />
              );
            }),
          )}
          <text
            x={ORIGIN.x + GRID_W + layer * SHIFT + 8}
            y={ORIGIN.y + GRID_H - layer * SHIFT - 2}
            className="fill-ink-soft font-mono text-[9px] uppercase tracking-[0.12em]"
          >
            {LAYERS[layer]}
          </text>
        </g>
      ))}

      {/* Progress path through the cube */}
      <polyline
        points={centres.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="#ea5420"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {centres.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i === centres.length - 1 ? 5 : 3.5} fill="#ea5420" />
      ))}

      {/* Axis labels */}
      {CRITERIA.map((c, col) => (
        <text
          key={c}
          x={cellAt(0, col, 0).x + (CELL_W - 4) / 2}
          y={ORIGIN.y + GRID_H + 18}
          textAnchor="middle"
          className="fill-ink-soft text-[10px]"
        >
          {c}
        </text>
      ))}
      {LEVELS.map((l, row) => (
        <text
          key={l}
          x={ORIGIN.x - 8}
          y={cellAt(0, 0, row).y + 17}
          textAnchor="end"
          className="fill-ink-soft text-[10px]"
        >
          {l}
        </text>
      ))}
      <text x={ORIGIN.x} y={ORIGIN.y + GRID_H + 44} className="fill-ink-mute font-mono text-[9px] uppercase tracking-[0.12em]">
        X criteria · Y levels · Z progress
      </text>
    </svg>
  );
}

export default function RubrikscubeShowcase({ index }: { index: string }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink-mute">({index}) Products</p>
            <h2 className="display mt-6 text-5xl sm:text-6xl">
              Rubriks<span className="italic text-sindoor">cube</span>
            </h2>
            <p className="display mt-3 text-2xl text-ink-soft sm:text-3xl">Grade in three dimensions.</p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              A rubric is a flat grid of criteria and performance levels. Rubrikscube adds the axis it was missing,
              progress, so every grade becomes a precise coordinate and a student&apos;s growth becomes a graph.
            </p>
            <ul className="mt-8 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href={RUBRIKSCUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-blue"
            >
              Try Rubrikscube
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-sky to-paper p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ink-soft">One student · Thesis</span>
                <span className="eyebrow text-ink-mute">Illustration</span>
              </div>
              <div className="mt-4">
                <CubeIllustration />
              </div>
              <div className="mt-2 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-paper">
                <span className="text-sm">Developing → Proficient → Exemplary</span>
                <span className="eyebrow text-marigold">Growth you can trace</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
