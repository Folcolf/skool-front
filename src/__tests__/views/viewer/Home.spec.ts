import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ViewerHome from '@/views/viewer/Home.vue';

describe('ViewerHome.vue', () => {
  it('affiche le message de bienvenue', () => {
    const wrapper = mount(ViewerHome, {
      global: {
        stubs: ['router-link'],
      },
    });
    expect(wrapper.text()).toContain('Bienvenue sur Skool');
  });

  it('affiche les liens router-link attendus', () => {
    const wrapper = mount(ViewerHome, {
      global: {
        stubs: ['router-link'],
      },
    });
    const links = wrapper.findAllComponents({ name: 'RouterLink' });
    // On attend 3 liens : notes, profil, classe
    expect(links).toHaveLength(3);
    const toValues = links.map((link) => link.attributes('to'));
    expect(toValues).toContain('/viewer/grades');
    expect(toValues).toContain('/viewer/profile');
    expect(toValues).toContain('/viewer/class');
  });

  it('affiche les boutons et leur texte', () => {
    const wrapper = mount(ViewerHome, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>' },
        },
      },
    });
    const actions = wrapper.findAll('.btn');
    expect(actions).toHaveLength(3);
    expect(actions[0].text()).toContain('Voir mes notes');
    expect(actions[1].text()).toContain('Mon profil');
    expect(actions[2].text()).toContain('Ma classe');
  });
});
