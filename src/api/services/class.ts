import { apiFetch } from '@/api/fetcher';
import type { SchoolClass } from '@/api/interfaces/Class';

// Liste toutes les classes
export async function getClasses(): Promise<SchoolClass[]> {
  return apiFetch<SchoolClass[]>('/classes');
}

// Récupère une classe par son id
export async function getClass(id: number): Promise<SchoolClass> {
  return apiFetch<SchoolClass>(`/classes/${id}`);
}

// Crée une nouvelle classe
export async function createClass(data: Omit<SchoolClass, 'id'>): Promise<void> {
  await apiFetch('/classes', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Supprime une classe par son id
export async function deleteClass(id: number): Promise<void> {
  await apiFetch(`/classes/${id}`, {
    method: 'DELETE',
  });
}
