import { apiFetch } from '@/api/fetcher';
import type { Student } from '@/api/interfaces/Student';
import type { Grade } from '@/api/interfaces/Grade';

// API Student Service
export const StudentService = {
  // Liste tous les élèves
  async list(): Promise<Student[]> {
    return apiFetch<Student[]>('/students');
  },

  // Détail d'un élève
  async get(id: number): Promise<Student> {
    return apiFetch<Student>(`/students/${id}`);
  },

  // Crée un élève
  async create(student: Omit<Student, 'id'>): Promise<void> {
    await apiFetch<void>('/students', {
      method: 'POST',
      body: JSON.stringify(student),
    });
  },

  // Supprime un élève
  async remove(id: number): Promise<void> {
    await apiFetch<void>(`/students/${id}`, {
      method: 'DELETE',
    });
  },

  // Liste les notes d'un élève
  async grades(id: number): Promise<Grade[]> {
    return apiFetch<Grade[]>(`/grades/student/${id}`);
  },

  // Moyennes par matière pour un élève
  async averages(id: number): Promise<Record<string, number>> {
    return apiFetch<Record<string, number>>(`/grades/student/${id}/averages`);
  },
};
