export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type QueryValue = string | number | boolean | null | undefined;

export interface RequestOptions extends Omit<
  RequestInit,
  "method" | "body" | "headers"
> {
  body?: unknown;
  headers?: Record<string, string>;
  query?: Record<string, QueryValue>;
}

export class HttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: unknown,
  ) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function resolveBaseUrl(baseUrl: string): string {
  if (baseUrl) return baseUrl;

  if (typeof window !== "undefined") return "";

  return process.env.NEXT_PUBLIC_SITE_URL ?? "";
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: Record<string, QueryValue>,
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(normalizedPath, `${baseUrl || "http://localhost:3000"}/`);

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined || value === null) continue;
    url.searchParams.set(key, String(value));
  }

  return baseUrl ? url.toString() : `${url.pathname}${url.search}`;
}

async function toHttpError(response: Response): Promise<HttpError> {
  let code = `HTTP_${response.status}`;
  let message = response.statusText || "Request failed";
  let details: unknown;

  try {
    const payload = (await response.json()) as {
      error?: { code?: string; message?: string; details?: unknown };
    };
    code = payload.error?.code ?? code;
    message = payload.error?.message ?? message;
    details = payload.error?.details;
  } catch {
    // La respuesta no era JSON; se mantiene el mensaje del status.
  }

  return new HttpError(response.status, code, message, details);
}

/**
 * Cliente HTTP común para repositorios.
 * Usa `fetch` y resuelve URL relativa en cliente y absoluta en servidor.
 */
export class FetchClient {
  private readonly baseUrl: string;

  constructor(baseUrl = "") {
    this.baseUrl = resolveBaseUrl(baseUrl);
  }

  get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("GET", path, options);
  }

  post<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("POST", path, options);
  }

  put<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("PUT", path, options);
  }

  patch<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("PATCH", path, options);
  }

  delete<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("DELETE", path, options);
  }

  private async request<T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    const { body, headers, query, ...init } = options;
    const url = buildUrl(this.baseUrl, path, query);

    const response = await fetch(url, {
      ...init,
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw await toHttpError(response);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }
}
