import { ApiError } from "./error";
import { buildQuery, fetchWithTimeout } from "./helpers";
import { getBaseUrl, getAuthToken } from "./apiClient";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiOptions<T = any> {
  method?: HttpMethod;
  body?: T;
  token?: string;
  params?: Record<string, any>;
  headers?: Record<string, string>;
  timeout?: number;
}

async function apiRequest<TResponse = any, TBody = any>(
  endpoint: string,
  options: ApiOptions<TBody> = {}
): Promise<TResponse> {
  const {
    method = "GET",
    body,
    token,
    params,
    headers = {},
    timeout = 10000,
  } = options;

  try {
    const authToken = token || getAuthToken();
    const baseUrl = getBaseUrl();

    const url = `${baseUrl}${endpoint}${buildQuery(params)}`;

    const response = await fetchWithTimeout(
      url,
      {
        method,
        headers: {
          ...(body instanceof FormData
            ? {}
            : { "Content-Type": "application/json" }),
          ...(authToken && { Authorization: `Bearer ${authToken}` }),
          ...headers,
        },
        body:
          body instanceof FormData
            ? body
            : body
            ? JSON.stringify(body)
            : undefined,
      },
      timeout
    );

    let data: any = null;

    try {
      data = await response.json();
    } catch {
      data = null;
    }

    // ❌ HTTP Errors
    if (!response.ok) {
      throw new ApiError({
        message:
          data?.message ||
          data?.error ||
          `Request failed with status ${response.status}`,
        status: response.status,
        data,
        type: response.status >= 500 ? "SERVER" : "CLIENT",
      });
    }

    return data as TResponse;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;

    // ⏱ Timeout
    if (error.name === "AbortError") {
      throw new ApiError({
        message: "Request timed out. Please try again.",
        type: "TIMEOUT",
        originalError: error,
      });
    }

    // 🌐 Network
    if (error instanceof TypeError) {
      throw new ApiError({
        message: "Network error. Check your connection.",
        type: "NETWORK",
        originalError: error,
      });
    }

    // ❓ Unknown
    throw new ApiError({
      message: error.message || "Unexpected error occurred",
      type: "UNKNOWN",
      originalError: error,
    });
  }
}

export default apiRequest;