import type { Results, Status } from "./types";

const BASE = "https://automl-ml-engine.onrender.com";

export class ApiError extends Error {}

// The backend reports many errors as HTTP 200 with an `error` field, so check both.
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, init);
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.");
  }
  const body = await res.json().catch(() => null);
  if (!res.ok || !body) throw new Error(`The server returned an error (${res.status}). Try again in a minute.`);
  // A failed training run has both `status` and `error`; let the caller show it.
  if (body.error && !body.status) throw new ApiError(String(body.error));
  return body as T;
}

export function uploadFile(file: File) {
  const form = new FormData();
  form.append("file", file);
  return request<{ job_id: string }>("/upload/", { method: "POST", body: form });
}

export const startTraining = (jobId: string) => request(`/train/${jobId}`, { method: "POST" });
export const getStatus = (jobId: string) => request<Status>(`/status/${jobId}`);
export const getResults = (jobId: string) => request<Results>(`/results/${jobId}`);
