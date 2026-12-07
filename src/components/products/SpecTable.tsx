/** Technical data table for product sheets. */
export function SpecTable({ caption, head, rows }: { caption: string; head: readonly string[]; rows: readonly (readonly string[])[] }) {
  return (
    <div className="card overflow-hidden" role="region" aria-label={caption} tabIndex={0}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-ink/[0.04]">
              {head.map((h) => (
                <th key={h} scope="col" className="px-6 py-4 text-sm font-medium text-ink/60">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-ink/8 transition-colors hover:bg-ink/[0.025]">
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-6 py-4 font-medium">{c}</th>
                  ) : (
                    <td key={j} className="tabular px-6 py-4 text-ink/80">{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
