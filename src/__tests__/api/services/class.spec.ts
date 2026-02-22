import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as classApi from '@/api/services/class'
import { apiFetch } from '@/api/fetcher'

vi.mock('@/api/fetcher', () => ({
  apiFetch: vi.fn(),
}))

describe('SchoolClass API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getClasses appelle apiFetch sur /classes', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue([])
    await classApi.getClasses()
    expect(apiFetch).toHaveBeenCalledWith('/classes')
  })

  it('getClass appelle apiFetch sur /classes/:id', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue({})
    await classApi.getClass(5)
    expect(apiFetch).toHaveBeenCalledWith('/classes/5')
  })

  it('createClass appelle apiFetch POST', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(undefined)
    const data = { name: '6A', students: [] }
    await classApi.createClass(data)
    expect(apiFetch).toHaveBeenCalledWith('/classes', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  })

  it('deleteClass appelle apiFetch DELETE', async () => {
    ;(apiFetch as jest.MockedFunction<typeof apiFetch>).mockResolvedValue(undefined)
    await classApi.deleteClass(3)
    expect(apiFetch).toHaveBeenCalledWith('/classes/3', {
      method: 'DELETE',
    })
  })
})
