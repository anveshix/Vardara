const configuredApiBase = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export const isApiConfigured = () => import.meta.env.DEV || Boolean(configuredApiBase);

export const API_UNAVAILABLE_MESSAGE =
  'AI generation is not connected on this deployment yet. You can keep learning from the course library; try this tool again after the service is configured.';

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (configuredApiBase) return `${configuredApiBase}${normalizedPath}`;
  return normalizedPath;
}

export async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  if (!isApiConfigured()) throw new Error(API_UNAVAILABLE_MESSAGE);

  try {
    return await fetch(apiUrl(path), init);
  } catch {
    throw new Error('The AI service could not be reached. Check your connection and try again.');
  }
}
