import { apiFetch } from '@/api/fetcher';
import type { Subject } from '@/api/interfaces/Subject';

// Liste toutes les matières
export async function getSubjects(): Promise<Subject[]> {
  return apiFetch<Subject[]>('/subjects');
}

// Récupère une matière par son id
export async function getSubject(id: number): Promise<Subject> {
  return apiFetch<Subject>(`/subjects/${id}`);
}

// Crée une nouvelle matière
export async function createSubject(data: Omit<Subject, 'id' | 'grades'>): Promise<void> {
  await apiFetch('/subjects', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Supprime une matière par son id
export async function deleteSubject(id: number): Promise<void> {
  await apiFetch(`/subjects/${id}`, {
    method: 'DELETE',
  });
}
