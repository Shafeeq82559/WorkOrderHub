/** Thin fetch wrapper. The SharePoint host injects the signed-in user's e-mail into window.__WOH_USER__. */
declare global {
  interface Window {
    __WOH_USER__?: string;
    __WOH_API__?: string;
  }
}

const base = (): string => window.__WOH_API__ || 'http://localhost:8080';

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: string[]) {
    super(message);
  }
}

const headers = (): Record<string, string> => ({
  'Content-Type': 'application/json',
  'X-User-Email': window.__WOH_USER__ || '',
});

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = res.statusText;
    let details: string[] | undefined;
    try {
      const body = await res.json();
      message = body.message || message;
      details = body.details;
    } catch (e) {
      // body was not JSON
    }
    throw new ApiError(res.status, message, details);
  }
  if (res.status === 204) {
    return undefined as unknown as T;
  }
  return (await res.json()) as T;
}

export const getJson = async <T>(path: string): Promise<T> =>
  handle<T>(await fetch(base() + path, { headers: headers() }));

export const postJson = async <T>(path: string, body?: unknown): Promise<T> =>
  handle<T>(
    await fetch(base() + path, { method: 'POST', headers: headers(), body: body === undefined ? undefined : JSON.stringify(body) }),
  );

export const putJson = async <T>(path: string, body: unknown): Promise<T> =>
  handle<T>(await fetch(base() + path, { method: 'PUT', headers: headers(), body: JSON.stringify(body) }));

export const deleteJson = async (path: string): Promise<void> =>
  handle<void>(await fetch(base() + path, { method: 'DELETE', headers: headers() }));

/** Downloads a file produced by the server (used for server-side reports). */
export const getBlob = async (path: string): Promise<Blob> => {
  const res = await fetch(base() + path, { headers: headers() });
  if (!res.ok) {
    throw new ApiError(res.status, res.statusText);
  }
  return res.blob();
};
