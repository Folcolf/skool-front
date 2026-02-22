import { apiFetch } from '@/api/fetcher';
import type { Grade } from '@/api/interfaces/Grade';

export const GradeService = {
  async list(): Promise<Grade[]> {
    return apiFetch<Grade[]>('/grades');
  },
  async get(id: number): Promise<Grade> {
    return apiFetch<Grade>(`/grades/${id}`);
  },
  async create(grade: Omit<Grade, 'id'>): Promise<void> {
    await apiFetch<void>('/grades', {
      method: 'POST',
      body: JSON.stringify(grade),
    });
  },
  async remove(id: number): Promise<void> {
    await apiFetch<void>(`/grades/${id}`, {
      method: 'DELETE',
    });
  },
};
