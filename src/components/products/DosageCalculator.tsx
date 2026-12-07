"use client";

import { useId, useState } from "react";

function format(ml: number) {
  if (ml >= 1000) return { value: (ml / 1000).toLocaleString(undefined, { maximumFractionDigits: 2 }), unit: "litres" };
  return { value: ml.toLocaleString(undefined, { maximumFractionDigits: 1 }), unit: "ml" };
}

/** Proportional dosing from the data-sheet treat rate. */
export function DosageCalculator({ productName, fluidLabel, mlPerLitre, presets }: { productName: string; fluidLabel: string; mlPerLitre: number; presets: number[] }) {
  const id = useId();
  const [litres, setLitres] = useState(presets[0] ?? 200);
  const dose = format(litres * mlPerLitre);
  return (
    <div className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-ink p-6 text-bone md:p-10">
      <div aria-hidden className="absolute -top-1/2 -right-1/4 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(229_55_45/0.4),transparent)] blur-3xl" />
      <p className="text-sm font-medium text-bone/60">Dosage calculator</p>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <label htmlFor={id} className="text-bone/80">{fluidLabel}</label>
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={1}
            max={1000000}
            value={Number.isFinite(litres) ? litres : ""}
            onChange={(e) => setLitres(Math.max(0, Number(e.target.value)))}
            className="mt-3 block h-16 w-full rounded-2xl border border-bone/15 bg-bone/[0.06] px-5 text-3xl font-semibold tabular outline-none transition focus:border-bone/50 focus:shadow-[0_0_0_4px_rgb(255_255_255/0.08)]"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setLitres(p)}
                aria-pressed={litres === p}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${litres === p ? "bg-bone text-ink" : "bg-bone/10 text-bone/80 hover:bg-bone/20"}`}
              >
                {p.toLocaleString()} L
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-bone/[0.07] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]" aria-live="polite">
          <p className="text-sm text-bone/60">{productName} required</p>
          <p className="display mt-2 text-6xl tabular">
            {dose.value}
            <span className="ml-2 text-2xl font-medium text-signal-bright">{dose.unit}</span>
          </p>
        </div>
      </div>
      <p className="mt-6 text-xs text-bone/55">Based on the manufacturer treat rate of {mlPerLitre * 1000} ml per 1,000 litres. Always follow the product label.</p>
    </div>
  );
}
