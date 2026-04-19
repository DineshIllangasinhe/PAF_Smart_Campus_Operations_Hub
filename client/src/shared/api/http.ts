import type { ErrorBody } from "../types/api";

export function formatErrorMessage(body: ErrorBody | null, fallback: string): string {
  if (!body) return fallback;
  if (body.validationErrors?.length) {
    return body.validationErrors.map((e) => `${e.field}: ${e.message}`).join(" · ");
  }
  return body.message || fallback;
}
