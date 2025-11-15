import { describe, it, expect, beforeEach, vi, Mock } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import Login from '@/views/auth/Login.vue';
import { useAuthStore } from '@/store/auth';
import { createTestingPinia } from '@pinia/testing';

// Mock useRouter de vue-router pour contrôler le push
vi.mock('vue-router', () => ({
  useRouter: () => mockRouter,
}));

// Mock le store d'authentification
vi.mock('@/store/auth', () => ({
  useAuthStore: vi.fn(),
}));

// Mock apiFetch
vi.mock('@/api/fetcher', () => ({
  apiFetch: vi.fn(),
}));

type AuthStoreMock = {
  login: Mock
  logout: Mock
  authHeader: string
  username: string
  password: string
}

declare global {
   
  var mockRouter: { push: Mock };
}
global.mockRouter = { push: vi.fn() };
const mockRouter = global.mockRouter;

describe('Login.vue', () => {
  let loginMock: Mock;
  let logoutMock: Mock;

  beforeEach(() => {
    loginMock = vi.fn();
    logoutMock = vi.fn();
    mockRouter.push.mockClear()
    ;(useAuthStore as Mock).mockReturnValue({
      login: loginMock,
      logout: logoutMock,
      authHeader: 'Basic dGVzdDp0ZXN0', // test:test
      username: '',
      password: '',
    } as AuthStoreMock);
    vi.clearAllMocks();
  });

  it('affiche le formulaire de connexion', () => {
    const wrapper = mount(Login, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn })],
      },
    });
    expect(wrapper.find('input[type="text"]').exists()).toBe(true);
    expect(wrapper.find('input[type="password"]').exists()).toBe(true);
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true);
  });

  it('affiche une erreur si les identifiants sont invalides', async () => {
    // Force apiFetch à échouer
    const { apiFetch } = await import('@/api/fetcher')
    ;(apiFetch as Mock).mockRejectedValue(new Error('401'));

    const wrapper = mount(Login, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn })],
      },
    });

    await wrapper.find('input[type="text"]').setValue('wrong');
    await wrapper.find('input[type="password"]').setValue('bad');
    await wrapper.find('form').trigger('submit.prevent');
    await flushPromises();

    expect(wrapper.html()).toContain('Nom d\'utilisateur ou mot de passe invalide');
    expect(logoutMock).toHaveBeenCalled();
  });

  it('redirige vers /admin si username contient admin', async () => {
    const { apiFetch } = await import('@/api/fetcher')
    ;(apiFetch as Mock).mockResolvedValue({});

    const wrapper = mount(Login, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn })],
      },
    });

    await wrapper.find('input[type="text"]').setValue('admin');
    await wrapper.find('input[type="password"]').setValue('secret');
    await wrapper.find('form').trigger('submit.prevent');
    await flushPromises();

    expect(loginMock).toHaveBeenCalledWith('admin', 'secret');
    expect(mockRouter.push).toHaveBeenCalledWith('/admin');
  });

  it('redirige vers /viewer si username ne contient pas admin', async () => {
    const { apiFetch } = await import('@/api/fetcher')
    ;(apiFetch as Mock).mockResolvedValue({});

    const wrapper = mount(Login, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn })],
      },
    });

    await wrapper.find('input[type="text"]').setValue('bob');
    await wrapper.find('input[type="password"]').setValue('pass');
    await wrapper.find('form').trigger('submit.prevent');
    await flushPromises();

    expect(loginMock).toHaveBeenCalledWith('bob', 'pass');
    expect(mockRouter.push).toHaveBeenCalledWith('/viewer');
  });
});
