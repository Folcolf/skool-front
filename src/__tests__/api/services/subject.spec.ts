import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as subjectApi from '@/api/services/subject'
import { apiFetch } from '@/api/fetcher'
import type { Subject } from '@/api/interfaces/Subject'

vi.mock('@/api/fetcher', () => ({
  apiFetch: vi.fn(),
}))

const mockSubject: Subject = {
  id: 1,
  name: 'Maths',
  coefficient: 2,
}

describe('SubjectService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getSubjects appelle apiFetch sur /subjects', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue([])
    await subjectApi.getSubjects()
    expect(apiFetch).toHaveBeenCalledWith('/subjects')
  })

  it('getSubject appelle apiFetch sur /subjects/:id', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue({})
    await subjectApi.getSubject(5)
    expect(apiFetch).toHaveBeenCalledWith('/subjects/5')
  })

  it('createSubject appelle apiFetch POST', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue(undefined)
    const data = { name: 'Histoire', coefficient: 2 }
    await subjectApi.createSubject(data)
    expect(apiFetch).toHaveBeenCalledWith(
      '/subjects',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(data),
      }),
    )
  })

  it('deleteSubject appelle apiFetch DELETE', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue(undefined)
    await subjectApi.deleteSubject(3)
    expect(apiFetch).toHaveBeenCalledWith(
      '/subjects/3',
      expect.objectContaining({
        method: 'DELETE',
      }),
    )
  })

  it('list() récupère toutes les matières', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue([mockSubject])
    const result = await subjectApi.getSubjects()
    expect(apiFetch).toHaveBeenCalledWith('/subjects')
    expect(result).toEqual([mockSubject])
  })

  it('get() récupère une matière par id', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue(mockSubject)
    const result = await subjectApi.getSubject(1)
    expect(apiFetch).toHaveBeenCalledWith('/subjects/1')
    expect(result).toEqual(mockSubject)
  })

  it('create() envoie une matière sans id', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue(undefined)
    const subjectData = { ...mockSubject }
    delete (subjectData as Partial<typeof mockSubject>).id
    await subjectApi.createSubject(subjectData as Omit<Subject, 'id'>)
    expect(apiFetch).toHaveBeenCalledWith('/subjects', {
      method: 'POST',
      body: JSON.stringify(subjectData),
    })
  })

  it('remove() supprime une matière par id', async () => {
    ;(apiFetch as unknown as { mockResolvedValue: () => void }).mockResolvedValue(undefined)
    await subjectApi.deleteSubject(1)
    expect(apiFetch).toHaveBeenCalledWith('/subjects/1', {
      method: 'DELETE',
    })
  })
})
