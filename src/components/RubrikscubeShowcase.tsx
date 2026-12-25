import { ProductSection } from "@/components/Product";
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
      viewBox="20 8 384 264"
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
          stroke="var(--bar-strong)"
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
                  fill={hit ? "var(--palm)" : front ? "var(--snow)" : "none"}
                  fillOpacity={hit ? 0.16 : 1}
                  stroke={hit ? "var(--iron)" : "var(--bar-strong)"}
                  strokeOpacity={front || hit ? 1 : 0.5}
                />
              );
            }),
          )}
          <text
            x={ORIGIN.x + GRID_W + layer * SHIFT + 6}
            y={ORIGIN.y + GRID_H - layer * SHIFT + 10}
            className="fill-moss text-[10px]"
          >
            {LAYERS[layer]}
          </text>
        </g>
      ))}

      {/* Progress path through the cube */}
      <polyline
        points={centres.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="var(--iron)"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {centres.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill="var(--iron)" />
      ))}

      {/* Axis labels */}
      {CRITERIA.map((c, col) => (
        <text
          key={c}
          x={cellAt(0, col, 0).x + (CELL_W - 4) / 2}
          y={ORIGIN.y + GRID_H + 18}
          textAnchor="middle"
          className="fill-iron text-[10px]"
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
          className="fill-iron text-[10px]"
        >
          {l}
        </text>
      ))}
      <text x={ORIGIN.x} y={ORIGIN.y + GRID_H + 44} className="fill-moss text-[10px]">
        X criteria, Y levels, Z progress
      </text>
    </svg>
  );
}

export default function RubrikscubeShowcase() {
  return (
    <ProductSection
      subject="Rubrikscube"
      rest="Grade in three dimensions"
      body="A rubric is a flat grid of criteria and performance levels. Rubrikscube adds the axis it was missing, progress, so every grade becomes a precise coordinate and a student's growth becomes a graph."
      features={features}
      href={RUBRIKSCUBE_URL}
      action="Try Rubrikscube"
      primary
    >
      <figure className="w-full min-w-0 overflow-hidden rounded-[11px] border bg-snow">
        <figcaption className="flex h-[46px] items-center justify-between gap-5 border-b px-5">
          <b>One student, Thesis</b>
          <span className="t-label text-moss">Illustration</span>
        </figcaption>
        <div className="px-5 py-5">
          <CubeIllustration />
        </div>
        <p className="border-t px-5 py-3.5">
          <b>Growth you can trace.</b> <span className="text-moss">Developing, then Proficient, then Exemplary</span>
        </p>
      </figure>
    </ProductSection>
  );
}
