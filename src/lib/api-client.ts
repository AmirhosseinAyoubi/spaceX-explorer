const BASE_URL =
  process.env.NEXT_PUBLIC_SPACEX_API_BASE_URL ?? "https://api.spacexdata.com/v4";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// TODO: Implement retry with exponential backoff for 429/5xx responses.
async function request<T>(
  url: string,
  options?: RequestInit,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, { ...options, signal });

  if (!response.ok) {
    throw new ApiError(
      `${response.status} ${response.statusText}`,
      response.status,
    );
  }

  return response.json();
}

export function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  return request(`${BASE_URL}${path}`, undefined, signal);
}

export function post<T>(
  path: string,
  body: unknown,
  signal?: AbortSignal,
): Promise<T> {
  return request(
    `${BASE_URL}${path}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    signal,
  );
}
