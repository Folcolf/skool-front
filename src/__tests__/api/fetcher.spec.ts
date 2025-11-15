import { describe, it, expect, vi, beforeEach } from 'vitest'
import { apiFetch } from '@/api/fetcher'
import { useAuthStore } from '@/store/auth'

globalThis.fetch = vi.fn()

vi.mock('@/store/auth', () => ({
  useAuthStore: vi.fn(),
}))

describe('apiFetch', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('ajoute le header Authorization si authHeader est présent', async () => {
    ;(useAuthStore as vi.Mock).mockReturnValue({ authHeader: 'Basic test', logout: vi.fn() })
    ;(globalThis.fetch as vi.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ success: true }),
      headers: { get: vi.fn().mockReturnValue('Basic test') },
    })

    const result = await apiFetch('/test')
    expect(globalThis.fetch).toHaveBeenCalled()
    const args = (globalThis.fetch as vi.Mock).mock.calls[0][1]
    expect(args.headers.get('Authorization')).toBe('Basic test')
    expect(result).toEqual({ success: true })
  })

  it('appelle logout si 401', async () => {
    const logout = vi.fn()
    ;(useAuthStore as vi.Mock).mockReturnValue({ authHeader: 'Basic test', logout })
    ;(globalThis.fetch as vi.Mock).mockResolvedValue({
      ok: false,
      status: 401,
      json: () => Promise.resolve({}),
      headers: { get: vi.fn() },
    })

    await expect(apiFetch('/test')).rejects.toThrow('Unauthorized')
    expect(logout).toHaveBeenCalled()
  })

  it("lance une erreur si la réponse n'est pas ok", async () => {
    ;(useAuthStore as vi.Mock).mockReturnValue({ authHeader: 'Basic test', logout: vi.fn() })
    ;(globalThis.fetch as vi.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      json: () => Promise.resolve({}),
      headers: { get: vi.fn() },
    })

    await expect(apiFetch('/test')).rejects.toThrow('API error: 500')
  })

  it('retourne le JSON si tout est ok', async () => {
    ;(useAuthStore as vi.Mock).mockReturnValue({ authHeader: '', logout: vi.fn() })
    ;(globalThis.fetch as vi.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ foo: 'bar' }),
      headers: { get: vi.fn() },
    })

    const result = await apiFetch('/test')
    expect(result).toEqual({ foo: 'bar' })
  })
})
