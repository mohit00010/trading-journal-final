type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiOptions<T = any> {
  method?: HttpMethod;
  body?: T;
  token?: string;
  params?: Record<string, any>;
  headers?: Record<string, string>;
  timeout?: number;
}

class ApiError extends Error {
  status?: number;
  data?: any;

  constructor(message: string, status?: number, data?: any) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

const BASE_URL = "http://localhost:8000/api";

// 🔹 Helper: Build query string
const buildQuery = (params?: Record<string, any>) => {
  if (!params) return "";
  const query = new URLSearchParams(params).toString();
  return query ? `?${query}` : "";
};

// 🔹 Helper: Timeout wrapper
const fetchWithTimeout = (url: string, options: RequestInit, timeout = 10000) => {
  return Promise.race([
    fetch(url, options),
    new Promise<Response>((_, reject) =>
      setTimeout(() => reject(new Error("Request timeout")), timeout)
    ),
  ]);
};

// 🔹 MAIN API FUNCTION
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
    // 🔐 Auto token fallback
    const authToken = token || localStorage.getItem("token");

    const url = `${BASE_URL}${endpoint}${buildQuery(params)}`;

    const res = await fetchWithTimeout(
      url,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(authToken && { Authorization: `Bearer ${authToken}` }),
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      },
      timeout
    );

    let data: any = null;

    try {
      data = await res.json();
    } catch {
      data = null; // handle non-json response
    }

    // ❌ HTTP Errors
    if (!res.ok) {
      throw new ApiError(
        data?.message || `Request failed with status ${res.status}`,
        res.status,
        data
      );
    }

    return data;
  } catch (error: any) {
    // 🌐 Network / Timeout errors
    if (error instanceof ApiError) {
      console.error("API ERROR:", error.message);
      throw error;
    }

    if (error.message === "Request timeout") {
      throw new ApiError("Request timed out. Please try again.");
    }

    if (error.name === "TypeError") {
      throw new ApiError("Network error. Check your connection.");
    }

    throw new ApiError(error.message || "Unexpected error occurred");
  }
}

export default apiRequest;
export { ApiError };