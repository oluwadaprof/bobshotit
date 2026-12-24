/** One silhouette drawn twice: first as an edge in the ground colour, then in ink on top. */
const Silhouette = () => (
  <>
    <path strokeWidth={4.5} d="M28 60 16 102M36 60l12 42" />
    <path strokeWidth={3} d="M17 98 9 126M47 98l8 28" />
    <path strokeWidth={4} d="M32 60v26" />
    <path strokeWidth={3} d="m33 78 3 40" />
    <path strokeWidth={1.75} d="M32 85 20 88M32 85l12 3" />
    <path strokeWidth={3} d="m36 49 17 8" />
    <path strokeWidth={5.5} d="m49 55.5 7 3.3" />
  </>
);

const Body = () => (
  <>
    <path d="M12 9h10l4-6h12l4 6h10a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4Z" />
    <path d="M12 5.5h7v3h-7z" />
    <path d="M23 38h18v4H23z" />
    <circle cx="32" cy="47" r="5.5" />
    <path d="M25 52h14l2 10H23z" />
  </>
);

export const Tripod = () => (
  <svg viewBox="0 0 64 132" className="block w-full overflow-visible [stroke-linecap:round]">
    <g className="fill-none stroke-ground [&_path]:[stroke-width:8px]">
      <Silhouette />
    </g>
    <g className="fill-ground stroke-ground stroke-[3]">
      <Body />
    </g>
    <g className="fill-none stroke-ink">
      <Silhouette />
    </g>
    <g className="fill-ink">
      <Body />
    </g>
    <path
      className="fill-none stroke-accent stroke-[4] [stroke-linecap:butt]"
      d="m14.5 96.5 5 1.5M44.5 98l5-1.5"
    />
    <circle cx="32" cy="23" r="11" className="fill-ground" />
  </svg>
);
