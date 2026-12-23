"use client";
import { useState } from "react";
import { uploadFile } from "@/lib/api";
import { setRun } from "@/lib/run";
import Alert from "./Alert";

/** First rows of the file, only for showing the person what they picked. */
async function readPreview(file: File) {
  const text = await file.slice(0, 20_000).text();
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .slice(0, 6)
    .map((line) => line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.replace(/^"|"$/g, "")));
}

export default function Upload() {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handle(file?: File) {
    if (!file || uploading) return;
    setError("");
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("That is not a CSV file. In Excel or Google Sheets, save or download it as CSV, then try again.");
      return;
    }
    setUploading(file.name);
    try {
      const preview = await readPreview(file);
      const { job_id } = await uploadFile(file);
      setRun({ jobId: job_id, fileName: file.name, preview, stage: "uploaded" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed. Try again.");
      setUploading(null);
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
      <div>
        <h1 className="mb-6 text-3xl font-bold tracking-tight">Upload your data</h1>
        <label
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files[0]); }}
          className={`flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-accent ${dragging ? "border-accent bg-raised" : "border-muted/60 bg-panel hover:border-accent"}`}
        >
          <input type="file" accept=".csv,text/csv" className="sr-only" disabled={!!uploading}
            onChange={(e) => { handle(e.target.files?.[0]); e.target.value = ""; }} />
          <span aria-live="polite" className="text-xl font-semibold break-all">
            {uploading ? `Uploading ${uploading}…` : "Drop a CSV file here"}
          </span>
          <span className="mt-2 max-w-[40ch] text-sm text-muted">
            {uploading ? "The first request can take up to a minute while the server wakes up." : "or choose one from your device"}
          </span>
          {!uploading && <span className="btn btn-primary mt-6">Choose file</span>}
        </label>
        {error && <Alert>{error}</Alert>}
      </div>

      <aside className="lg:pt-15">
        <h2 className="font-semibold">A good file has</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line text-sm text-muted">
          <li className="py-3">Column names in the first row.</li>
          <li className="py-3">One row for each example, such as one student or one customer.</li>
          <li className="py-3">A column with the answer you want to predict, such as yes or no.</li>
          <li className="py-3">A few hundred rows, if you have them. Very small files give shaky scores.</li>
        </ul>
      </aside>
    </div>
  );
}
