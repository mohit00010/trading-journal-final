export type ApiErrorType =
  | "NETWORK"
  | "TIMEOUT"
  | "SERVER"
  | "CLIENT"
  | "UNKNOWN";

export class ApiError extends Error {
  status?: number;
  data?: any;
  type: ApiErrorType;
  originalError?: unknown;

  constructor({
    message,
    status,
    data,
    type = "UNKNOWN",
    originalError,
  }: {
    message: string;
    status?: number;
    data?: any;
    type?: ApiErrorType;
    originalError?: unknown;
  }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.type = type;
    this.originalError = originalError;
  }

  // 🔍 Helper: check error types
  isNetworkError() {
    return this.type === "NETWORK";
  }

  isTimeoutError() {
    return this.type === "TIMEOUT";
  }

  isServerError() {
    return this.type === "SERVER";
  }

  isClientError() {
    return this.type === "CLIENT";
  }
}