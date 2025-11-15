import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as fetcher from '@/api/fetcher'
import { GradeService } from '@/api/services/grade'
import type { Grade } from '@/api/services/grade'

vi.mock('@/api/fetcher', () => ({
  apiFetch: vi.fn(),
}))

const mockGrade: Grade = {
  id: 1,
  value: 15,
  student: { id: 2, firstName: 'Alice', lastName: 'Dupont', schoolClass: undefined, grades: [] },
  subject: { id: 3, name: 'Maths', coefficient: 2 },
}

describe('GradeService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('list() récupère toutes les notes', async () => {
    ;(fetcher.apiFetch as jest.MockedFunction<typeof fetcher.apiFetch>).mockResolvedValue([
      mockGrade,
    ])
    const result = await GradeService.list()
    expect(fetcher.apiFetch).toHaveBeenCalledWith('/grades')
    expect(result).toEqual([mockGrade])
  })

  it('get() récupère une note par id', async () => {
    ;(fetcher.apiFetch as jest.MockedFunction<typeof fetcher.apiFetch>).mockResolvedValue(mockGrade)
    const result = await GradeService.get(1)
    expect(fetcher.apiFetch).toHaveBeenCalledWith('/grades/1')
    expect(result).toEqual(mockGrade)
  })

  it('create() envoie une note sans id', async () => {
    ;(fetcher.apiFetch as jest.MockedFunction<typeof fetcher.apiFetch>).mockResolvedValue(undefined)
    const gradeData = { ...mockGrade }
    delete (gradeData as Partial<typeof mockGrade>).id
    await GradeService.create(gradeData as Omit<Grade, 'id'>)
    expect(fetcher.apiFetch).toHaveBeenCalledWith('/grades', {
      method: 'POST',
      body: JSON.stringify(gradeData),
    })
  })

  it('remove() supprime une note par id', async () => {
    ;(fetcher.apiFetch as jest.MockedFunction<typeof fetcher.apiFetch>).mockResolvedValue(undefined)
    await GradeService.remove(1)
    expect(fetcher.apiFetch).toHaveBeenCalledWith('/grades/1', {
      method: 'DELETE',
    })
  })
})
