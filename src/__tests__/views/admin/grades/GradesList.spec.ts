import { describe, it, expect, beforeEach, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import AdminGradesList from '@/views/admin/grades/GradesList.vue';

// Mocks API services
vi.mock('@/api/services/grade', () => ({
  GradeService: {
    list: vi.fn().mockResolvedValue([
      {
        id: 1,
        value: 15,
        student: { id: 1, firstName: 'Alice', lastName: 'Dupont' },
        subject: { id: 1, name: 'Maths', coefficient: 2 },
      },
    ]),
    create: vi.fn().mockResolvedValue(undefined),
    remove: vi.fn().mockResolvedValue(undefined),
  },
}));
vi.mock('@/api/services/student', () => ({
  StudentService: {
    list: vi.fn().mockResolvedValue([
      { id: 1, firstName: 'Alice', lastName: 'Dupont' },
      { id: 2, firstName: 'Bob', lastName: 'Martin' },
    ]),
  },
}));
vi.mock('@/api/services/subject', () => ({
  getSubjects: vi.fn().mockResolvedValue([
    { id: 1, name: 'Maths', coefficient: 2 },
    { id: 2, name: 'Français', coefficient: 1 },
  ]),
}));

describe('AdminGradesList.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche la liste des notes', async () => {
    const wrapper = mount(AdminGradesList);
    await flushPromises();
    expect(wrapper.text()).toContain('Gestion des notes');
    expect(wrapper.findAll('tbody tr')).toHaveLength(1);
    expect(wrapper.html()).toContain('Alice Dupont');
    expect(wrapper.html()).toContain('Maths');
    expect(wrapper.html()).toContain('15');
  });

  it('ouvre le formulaire d\'ajout', async () => {
    const wrapper = mount(AdminGradesList);
    await flushPromises();
    await wrapper.find('button.btn').trigger('click');
    expect(wrapper.find('.modal').exists()).toBe(true);
    expect(wrapper.find('form').exists()).toBe(true);
  });

  it('ferme le modal d\'ajout quand on clique sur Annuler', async () => {
    const wrapper = mount(AdminGradesList);
    await flushPromises();
    await wrapper.find('button.btn').trigger('click');
    expect(wrapper.find('.modal').exists()).toBe(true);
    await wrapper.find('button.btn-secondary').trigger('click');
    await flushPromises();
    expect(wrapper.find('.modal').exists()).toBe(false);
  });

  it('ajoute une note', async () => {
    const { GradeService } = await import('@/api/services/grade');
    const wrapper = mount(AdminGradesList);
    await flushPromises();
    await wrapper.find('button.btn').trigger('click');
    // Sélectionne élève, matière, valeur
    // On cible les selects et input par leur ordre dans le DOM
    const selects = wrapper.findAll('select');
    // Typage explicite des éléments HTMLSelectElement
    const studentSelect = selects[0].element as HTMLSelectElement;
    const subjectSelect = selects[1].element as HTMLSelectElement;
    studentSelect.value = '1';
    subjectSelect.value = '2';
    selects[0].trigger('change');
    selects[1].trigger('change');
    await wrapper.find('input[type="number"]').setValue('18');
    await wrapper.find('form').trigger('submit.prevent');
    await flushPromises();
    expect(GradeService.create).toHaveBeenCalledWith({
      value: 18,
      student: { id: 1, firstName: 'Alice', lastName: 'Dupont' },
      subject: { id: 2, name: 'Français', coefficient: 1 },
    });
  });

  it('supprime une note', async () => {
    const { GradeService } = await import('@/api/services/grade');
    global.confirm = vi.fn(() => true);
    const wrapper = mount(AdminGradesList);
    await flushPromises();
    await wrapper.find('button.btn-danger').trigger('click');
    await flushPromises();
    expect(GradeService.remove).toHaveBeenCalledWith(1);
  });
});
