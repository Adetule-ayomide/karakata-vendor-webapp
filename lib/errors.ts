import type { ApiErrorBody } from "@/types/api";

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(status: number, body: ApiErrorBody) {
    super(body.message ?? "Request failed");
    this.status = status;
    this.errors = body.errors;
  }
}
