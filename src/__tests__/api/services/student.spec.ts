import { describe, it, expect, vi, beforeEach } from 'vitest'
import { StudentService, type Student, type Grade } from '@/api/services/student'
import { apiFetch } from '@/api/fetcher'

vi.mock('@/api/fetcher', () => ({
  apiFetch: vi.fn(),
}))

describe('StudentService', () => {
  const mockStudent: Student = {
    id: 1,
    firstName: 'Alice',
    lastName: 'Dupont',
    schoolClass: { id: 1, name: '6A' },
    grades: [],
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('list() retourne la liste des élèves', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue([mockStudent])
    const result = await StudentService.list()
    expect(apiFetch).toHaveBeenCalledWith('/students')
    expect(result).toEqual([mockStudent])
  })

  it('get() retourne le détail d\'un élève', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(mockStudent)
    const result = await StudentService.get(1)
    expect(apiFetch).toHaveBeenCalledWith('/students/1')
    expect(result).toEqual(mockStudent)
  })

  it('create() envoie les bonnes données', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(undefined)
    const newStudent = { firstName: 'Bob', lastName: 'Martin', schoolClass: { id: 2, name: '5B' } }
    await StudentService.create(newStudent)
    expect(apiFetch).toHaveBeenCalledWith('/students', {
      method: 'POST',
      body: JSON.stringify(newStudent),
    })
  })

  it('remove() appelle le bon endpoint', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(undefined)
    await StudentService.remove(1)
    expect(apiFetch).toHaveBeenCalledWith('/students/1', { method: 'DELETE' })
  })

  it('grades() retourne les notes de l\'élève', async () => {
    const grades: Grade[] = [
      { id: 1, value: 15, subject: { id: 1, name: 'Maths', coefficient: 2 } },
    ]
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(grades)
    const result = await StudentService.grades(1)
    expect(apiFetch).toHaveBeenCalledWith('/grades/student/1')
    expect(result).toEqual(grades)
  })

  it('averages() retourne les moyennes par matière', async () => {
    const averages = { Maths: 14.5, Français: 13 }
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(averages)
    const result = await StudentService.averages(1)
    expect(apiFetch).toHaveBeenCalledWith('/grades/student/1/averages')
    expect(result).toEqual(averages)
  })
})
