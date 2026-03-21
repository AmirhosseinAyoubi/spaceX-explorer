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

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new ApiError(
      `${response.status} ${response.statusText}`,
      response.status,
    );
  }

  return response.json();
}

export function get<T>(path: string): Promise<T> {
  return request(`${BASE_URL}${path}`);
}

export function post<T>(path: string, body: unknown): Promise<T> {
  return request(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
