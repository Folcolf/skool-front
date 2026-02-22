import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AdminHome from '@/views/admin/Home.vue';

describe('AdminHome.vue', () => {
  it('affiche le tableau de bord admin avec les liens router-link attendus', () => {
    const wrapper = mount(AdminHome, {
      global: {
        stubs: ['router-link'],
      },
    });
    expect(wrapper.text()).toContain('Tableau de bord Administrateur');
    // Vérifie la présence des liens router-link avec les bons attributs "to"
    const links = wrapper.findAllComponents({ name: 'router-link' });
    const toValues = links.map((link) => link.attributes('to'));
    expect(toValues).toContain('/admin/students');
    expect(toValues).toContain('/admin/classes');
    expect(toValues).toContain('/admin/grades');
    expect(toValues).toContain('/admin/subjects');
    expect(links).toHaveLength(4);
  });

  it('affiche les titres et descriptions de chaque carte du dashboard', () => {
    const wrapper = mount(AdminHome, {
      global: {
        stubs: {
          'router-link': {
            template: '<a><slot /></a>',
          },
        },
      },
    });
    const cards = wrapper.findAll('.dashboard-card');
    expect(cards).toHaveLength(4);
    expect(cards[0].text()).toContain('Gestion des élèves');
    expect(cards[0].text()).toContain('Ajouter, modifier ou supprimer les élèves.');
    expect(cards[1].text()).toContain('Gestion des classes');
    expect(cards[1].text()).toContain('Créer, modifier ou supprimer les classes.');
    expect(cards[2].text()).toContain('Gestion des notes');
    expect(cards[2].text()).toContain('Ajouter, modifier ou supprimer les notes des élèves.');
    expect(cards[3].text()).toContain('Gestion des matières');
    expect(cards[3].text()).toContain('Ajouter, modifier ou supprimer les matières.');
  });
});
