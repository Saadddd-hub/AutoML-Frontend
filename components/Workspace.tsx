"use client";
import { setRun, useRun } from "@/lib/run";
import Results from "./Results";
import Training from "./Training";
import Upload from "./Upload";

const STEPS = ["Upload", "Train", "Results"];

export default function Workspace() {
  const run = useRun();
  const step = !run ? 0 : run.stage === "done" ? 2 : 1;

  return (
    <div className="wrap py-10">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <ol className="flex gap-2 text-sm sm:gap-4">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}
              className={`w-20 border-t-2 pt-2 sm:w-32 ${i <= step ? "border-accent" : "border-line"} ${i === step ? "font-semibold" : "text-muted"}`}>
              {s}
            </li>
          ))}
        </ol>
        {run && <button type="button" className="btn btn-quiet" onClick={() => setRun(null)}>Start over</button>}
      </div>

      {!run ? <Upload /> : run.stage === "done" ? <Results run={run} /> : <Training run={run} />}
    </div>
  );
}
