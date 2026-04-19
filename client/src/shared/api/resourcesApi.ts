import type { ApiResponse, ErrorBody } from "../types/api";
import type { Resource, ResourcePayload, ResourceType } from "../types/resource";
import { formatErrorMessage } from "./http";

const BASE = "/api/resources";

async function readJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function listResources(): Promise<Resource[]> {
  const res = await fetch(BASE);
  const json = await readJson(res);
  if (!res.ok) {
    throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  }
  const body = json as ApiResponse<Resource[]> | null;
  if (!body?.data) throw new Error("Unexpected response");
  return body.data;
}

export async function searchResources(params: {
  type?: ResourceType;
  capacity?: number;
  location?: string;
}): Promise<Resource[]> {
  const q = new URLSearchParams();
  if (params.type) q.set("type", params.type);
  if (params.capacity != null) q.set("capacity", String(params.capacity));
  if (params.location?.trim()) q.set("location", params.location.trim());
  const url = q.toString() ? `${BASE}/search?${q}` : BASE;
  const res = await fetch(url);
  const json = await readJson(res);
  if (!res.ok) {
    throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  }
  const body = json as ApiResponse<Resource[]> | null;
  if (!body?.data || !Array.isArray(body.data)) throw new Error("Unexpected response");
  return body.data;
}

export async function getResource(id: string): Promise<Resource> {
  const res = await fetch(`${BASE}/${id}`);
  const json = await readJson(res);
  if (!res.ok) {
    throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  }
  const body = json as ApiResponse<Resource> | null;
  if (!body?.data) throw new Error("Unexpected response");
  return body.data;
}

export async function createResource(payload: ResourcePayload): Promise<Resource> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await readJson(res);
  if (!res.ok) {
    throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  }
  const body = json as ApiResponse<Resource> | null;
  if (!body?.data) throw new Error("Unexpected response");
  return body.data;
}

export async function updateResource(id: string, payload: ResourcePayload): Promise<Resource> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await readJson(res);
  if (!res.ok) {
    throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  }
  const body = json as ApiResponse<Resource> | null;
  if (!body?.data) throw new Error("Unexpected response");
  return body.data;
}

export async function deleteResource(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const json = await readJson(res);
    throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  }
}
