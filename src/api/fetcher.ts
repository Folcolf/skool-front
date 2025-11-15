import { useAuthStore } from '@/store/auth';

/**
 * Utilitaire fetch pour l'API, avec gestion automatique du Basic Auth depuis Pinia.
 * @param url - L'URL à appeler (chemin relatif à l'API).
 * @param options - Options fetch standards.
 * @returns La réponse typée de l'API.
 */
export async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const authStore = useAuthStore();
  const headers = new Headers(options.headers || {});
  if (authStore.authHeader) {
    headers.set('Authorization', authStore.authHeader);
  }
  headers.set('Content-Type', 'application/json');

  const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}${url}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  if (response.status === 401) {
    authStore.logout();
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}
