"use client";
import { useEffect, useState } from "react";
import { ApiError, getStatus, startTraining } from "@/lib/api";
import { Run, setRun } from "@/lib/run";
import Alert from "./Alert";

const POLL_MS = 4000;

export default function Training({ run }: { run: Run }) {
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [now, setNow] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const training = run.stage === "training";

  async function start() {
    setStarting(true);
    setError("");
    setProgress(0);
    try {
      await startTraining(run.jobId);
      setRun({ ...run, stage: "training", startedAt: Date.now(), reason: undefined });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Training did not start. Try again.");
    }
    setStarting(false);
  }

  useEffect(() => {
    if (!training) return;
    let stopped = false;
    let misses = 0;
    let timer: ReturnType<typeof setTimeout>;
    // One request at a time: the next poll is scheduled only after this one returns.
    async function poll() {
      try {
        const s = await getStatus(run.jobId);
        if (stopped) return;
        misses = 0;
        setError("");
        setProgress(s.progress);
        if (s.status === "completed") return setRun({ ...run, stage: "done" });
        if (s.status === "failed") return setRun({ ...run, stage: "failed", reason: s.error });
      } catch (e) {
        if (stopped) return;
        if (e instanceof ApiError) return setError("The server no longer has this run. Select Start over and upload the file again.");
        if (++misses >= 5) return setError((e as Error).message);
      }
      timer = setTimeout(poll, POLL_MS);
    }
    poll();
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      stopped = true;
      clearTimeout(timer);
      clearInterval(clock);
    };
  }, [run, training, attempt]);

  const seconds = run.startedAt && now ? Math.max(0, Math.floor((now - run.startedAt) / 1000)) : 0;
  const [columns = [], ...rows] = run.preview;

  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight break-all">
        {training ? "Training models" : run.stage === "failed" ? "Training failed" : "Check your file, then train"}
      </h1>
      <p className="mt-2 text-muted break-all">{run.fileName}</p>

      {training ? (
        <div className="mt-8 rounded-lg border border-line bg-panel p-6">
          <div className="flex justify-between gap-4 text-sm tabular-nums">
            <p role="status">{progress ? `${progress}% complete` : "Waiting for the server"}</p>
            <p className="text-muted">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} elapsed</p>
          </div>
          <div role="progressbar" aria-label="Training progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}
            className="mt-3 h-2 overflow-hidden rounded-sm bg-raised">
            <div className="relative h-full overflow-hidden bg-accent transition-[width] duration-700" style={{ width: `${Math.max(progress, 8)}%` }}>
              <div className="working absolute inset-y-0 w-2/5 bg-white/40" />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            The bar moves in big jumps, so a pause is normal. You can refresh this page without losing the run.
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <button type="button" className="btn btn-primary" onClick={start} disabled={starting}>
            {starting ? "Starting…" : run.stage === "failed" ? "Try training again" : "Train models"}
          </button>
        </div>
      )}

      {run.stage === "failed" && (
        <Alert>The server could not train on this file. Check that it has a column to predict and more than a few rows.
          {run.reason && <span className="mt-1 block break-all">Server message: {run.reason}</span>}
        </Alert>
      )}
      {error && (
        <Alert>
          {error}
          {training && (
            <button type="button" className="btn btn-quiet ml-3 text-ink" onClick={() => { setError(""); setAttempt((a) => a + 1); }}>
              Check again
            </button>
          )}
        </Alert>
      )}

      {columns.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-3 font-semibold">First rows of your file</h2>
          <div className="overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label="File preview">
            <table className="w-full whitespace-nowrap text-left font-mono text-xs">
              <thead className="bg-panel">
                <tr>{columns.map((c, i) => <th key={i} scope="col" className="px-4 py-3 font-medium">{c}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-line text-muted">
                    {r.map((c, j) => <td key={j} className="px-4 py-2.5">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
