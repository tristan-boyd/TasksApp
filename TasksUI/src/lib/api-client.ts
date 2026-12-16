let refreshPromise: Promise<boolean> | null = null;
let csrfToken: string | null = null;
export function setCsrfToken(token: string) {
  csrfToken = token;
}

async function refreshAccessToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${import.meta.env.VITE_API_URL}/Auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then(async (res) => {
        if (!res.ok) return false;
        const body: { csrfToken: string } = await res.json();
        setCsrfToken(body.csrfToken);
        return true;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

// Fire-and-forget ping so a cold API and an auto-paused database start waking up
// as soon as the site loads, before the user's first real request needs them.
export function warmUpApi(): void {
  fetch(`${import.meta.env.VITE_API_URL}/Health/ready`, {
    cache: "no-store",
  }).catch(() => {});
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
  isRetry = false,
): Promise<T> {
  const method = options?.method?.toUpperCase() ?? "GET";
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options?.headers as Record<string, string> | undefined),
  };
  if (["POST", "PUT", "DELETE"].includes(method) && csrfToken) {
    headers["X-CSRF-TOKEN"] = csrfToken;
  }
  const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers,
  });

  if (response.status === 401 && !isRetry) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return apiFetch<T>(path, options, true);
    }
    throw new Error("Request failed: 401");
  }

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) return undefined as T;
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
