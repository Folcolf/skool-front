import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import ViewerGradesList from '@/views/viewer/grades/GradesList.vue'
import { useAuthStore } from '@/store/auth'
import { StudentService } from '@/api/services/student'

vi.mock('@/store/auth', () => ({
  useAuthStore: vi.fn(),
}))
vi.mock('@/api/services/student', () => ({
  StudentService: {
    grades: vi.fn(),
    averages: vi.fn(),
  },
}))

interface Subject {
  id: number
  name: string
  coefficient: number
}

interface Grade {
  id: number
  value: number
  subject: Subject
}

describe('ViewerGradesList.vue', () => {
  const mockGrades: Grade[] = [
    {
      id: 1,
      value: 15,
      subject: { id: 1, name: 'Maths', coefficient: 2 },
    },
    {
      id: 2,
      value: 12,
      subject: { id: 2, name: 'Français', coefficient: 1 },
    },
  ]
  const mockAverages: Record<string, number> = {
    Maths: 14.5,
    Français: 13,
  }

  beforeEach(() => {
    vi.clearAllMocks()
    ;(useAuthStore as jest.MockedFunction<typeof useAuthStore>).mockReturnValue({ username: '42' })
    ;(StudentService.grades as jest.MockedFunction<typeof StudentService.grades>).mockResolvedValue(
      mockGrades,
    )
    ;(
      StudentService.averages as jest.MockedFunction<typeof StudentService.averages>
    ).mockResolvedValue(mockAverages)
  })

  it('affiche les notes et les moyennes', async () => {
    const wrapper = mount(ViewerGradesList)
    await flushPromises()

    // Vérifie l'affichage des notes
    expect(wrapper.text()).toContain('Maths')
    expect(wrapper.text()).toContain('15')
    expect(wrapper.text()).toContain('Français')
    expect(wrapper.text()).toContain('12')

    // Vérifie l'affichage des moyennes
    expect(wrapper.text()).toContain('Moyennes par matière')
    expect(wrapper.text()).toContain('Maths :')
    expect(wrapper.text()).toContain('14.50')
    expect(wrapper.text()).toContain('Français :')
    expect(wrapper.text()).toContain('13.00')
  })

  it('affiche un message si aucune note', async () => {
    ;(StudentService.grades as jest.MockedFunction<typeof StudentService.grades>).mockResolvedValue(
      [],
    )
    ;(
      StudentService.averages as jest.MockedFunction<typeof StudentService.averages>
    ).mockResolvedValue({})
    const wrapper = mount(ViewerGradesList)
    await flushPromises()
    expect(wrapper.text()).toContain('Aucune note trouvée')
  })

  it('affiche un message de chargement', async () => {
    let resolveGrades: (() => void) | undefined
    ;(StudentService.grades as vi.Mock).mockImplementation(
      () =>
        new Promise<Grade[]>((resolve) => {
          resolveGrades = resolve
        }),
    )
    ;(StudentService.averages as vi.Mock).mockResolvedValue({})
    // Initialisation immédiate pour éviter undefined
    ;(StudentService.grades as vi.Mock).mockResolvedValue([])
    const wrapper = mount(ViewerGradesList)
    expect(wrapper.text()).toContain('Chargement...')
    if (resolveGrades) {
      resolveGrades([])
    }
    await flushPromises()
  })

  it('affiche le tableau avec les bonnes colonnes', async () => {
    const wrapper = mount(ViewerGradesList)
    await flushPromises()
    const headers = wrapper.findAll('th')
    expect(headers[0].text()).toContain('Matière')
    expect(headers[1].text()).toContain('Note')
    expect(headers[2].text()).toContain('Coefficient')
  })

  it("gère le cas où l'id élève est absent ou invalide", async () => {
    ;(useAuthStore as jest.MockedFunction<typeof useAuthStore>).mockReturnValue({ username: '' })
    const wrapper = mount(ViewerGradesList)
    await flushPromises()
    expect(wrapper.text()).toContain('Aucune note trouvée')
  })

  it('gère une erreur lors de la récupération des notes', async () => {
    ;(StudentService.grades as jest.MockedFunction<typeof StudentService.grades>).mockRejectedValue(
      undefined,
    )
    ;(
      StudentService.averages as jest.MockedFunction<typeof StudentService.averages>
    ).mockRejectedValue(undefined)
    const wrapper = mount(ViewerGradesList)
    await flushPromises()
    expect(wrapper.text()).toContain('Aucune note trouvée')
  })
})
