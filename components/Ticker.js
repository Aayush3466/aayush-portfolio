const items = [
  "FIRST COMMIT PUSHED AT 06:42",
  "CGPA 8.93 / 10.00",
  "SIX RESEARCH WORKS ON FILE",
  "TWO IEEE ICCCNT PAPERS",
  "SINGLE-SOURCE COFFEE FROM BHAKTAPUR",
  "COMPEX SCHOLAR, GOVT. OF INDIA",
  "MICROARRAY PSO ENSEMBLE — UNDER REVIEW",
  "QUANTUM ENSEMBLE — 95.05% ACCURACY",
  "WRITING DAILY, 04:20 SHARP",
];

export default function Ticker() {
  const track = [...items, ...items];
  return (
    <div className="border-y border-ink/15 bg-paperDeep/40 overflow-hidden">
      <div className="marquee-track flex whitespace-nowrap py-2.5">
        {track.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center text-[11px] tracking-widerx uppercase text-ink/70 px-8"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-rust mr-3" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
