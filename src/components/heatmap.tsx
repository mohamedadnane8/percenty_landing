// The progress calendar from the app (HabitHeatmap): 21 scheduled days, 7 to a row, oldest first.
// 0 not logged, 1 tiny version, 2 full habit. The last 12 days are logged, to match the 12-day streak shown.
const days = [2, 1, 2, 0, 2, 2, 1, 0, 0, 2, 2, 1, 2, 2, 1, 2, 1, 2, 2, 1, 2];

const fills = ["bg-heat-empty", "bg-heat-tiny", "bg-heat-full"];
const labels = ["Not logged", "Tiny version", "Full habit"];

export function Heatmap({ className = "" }: { className?: string }) {
  return (
    <figure className={`rounded-2xl bg-white p-5 shadow-card sm:p-6 ${className}`}>
      <figcaption>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-extrabold">📖 Read 20 pages</p>
          <p className="rounded-xl bg-flame px-2.5 py-1 text-sm font-bold text-[#3a1605]">🔥 12 day streak</p>
        </div>
        <p className="mt-1 text-muted italic">Read more books</p>
        <p className="sr-only">
          An example progress calendar for the last 21 days: light green days are the tiny version, dark green days are the full habit,
          and pale days were not logged.
        </p>
      </figcaption>

      <div className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2" aria-hidden="true">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <span key={index} className="text-center text-xs text-[#6b6b6b]">
            {day}
          </span>
        ))}
        {days.map((value, index) => (
          <span
            key={index}
            className={`heat-cell aspect-square rounded-[6px] ${fills[value]} ${index === days.length - 1 ? "ring-2 ring-[#6b7280]" : ""}`}
            style={{ "--i": index } as React.CSSProperties}
          />
        ))}
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold text-muted">
        {labels.map((label, index) => (
          <li key={label} className="flex items-center gap-1.5">
            <span className={`size-3.5 rounded-[3px] ${fills[index]}`} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
