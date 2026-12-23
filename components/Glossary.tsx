import { METRICS } from "@/lib/metrics";

export default function Glossary() {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {Object.values(METRICS).map((m) => (
        <div key={m.label} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-semibold">{m.label}</dt>
          <dd className="max-w-[65ch] text-muted">{m.meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
