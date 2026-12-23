import { useSyncExternalStore } from "react";

/** The current run, kept in localStorage so a page refresh does not lose it. */
export interface Run {
  jobId: string;
  fileName: string;
  preview: string[][];
  stage: "uploaded" | "training" | "done" | "failed";
  startedAt?: number;
  reason?: string;
}

const KEY = "automl:run";
const listeners = new Set<() => void>();
let raw: string | null = null;
let parsed: Run | null = null;
let memory: string | null = null; // used when storage is blocked

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return memory;
  }
}

function snapshot() {
  const next = read();
  if (next !== raw) {
    raw = next;
    try {
      parsed = next ? (JSON.parse(next) as Run) : null;
    } catch {
      parsed = null;
    }
  }
  return parsed;
}

export function setRun(run: Run | null) {
  memory = run ? JSON.stringify(run) : null;
  try {
    if (memory) localStorage.setItem(KEY, memory);
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const useRun = () => useSyncExternalStore(subscribe, snapshot, () => null);
