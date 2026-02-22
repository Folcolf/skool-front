<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-900">
    <form class="bg-neutral-800 p-8 rounded-xl shadow min-w-[320px] max-w-[95vw] flex flex-col gap-5" @submit.prevent="onLogin">
      <h1 class="mb-4 text-2xl font-bold text-brand-700 text-center">Connexion</h1>
      <div class="flex flex-col gap-1">
        <label for="username" class="font-medium text-neutral-100">Nom d'utilisateur</label>
        <input id="username" v-model="username" type="text" autocomplete="username" required class="p-2 rounded border border-neutral-400 text-base bg-neutral-900 text-neutral-100" />
      </div>
      <div class="flex flex-col gap-1">
        <label for="password" class="font-medium text-neutral-100">Mot de passe</label>
        <input id="password" v-model="password" type="password" autocomplete="current-password" required class="p-2 rounded border border-neutral-400 text-base bg-neutral-900 text-neutral-100" />
      </div>
      <div v-if="error" class="text-error-500 bg-error-900 rounded p-2 text-center text-base">{{ error }}</div>
      <button class="bg-brand-500 text-white rounded px-6 py-2 font-semibold hover:bg-brand-700 transition" type="submit" :disabled="loading">
        {{ loading ? 'Connexion...' : 'Se connecter' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { apiFetch } from '@/api/fetcher'

const username = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const router = useRouter()
const auth = useAuthStore()

async function onLogin() {
  error.value = ''
  loading.value = true
  try {
    // Teste l'authentification en appelant une route protégée (ex: /students)
    const token = btoa(`${username.value}:${password.value}`)
    auth.login(username.value, password.value)

    // On vérifie l'accès en appelant une route protégée
    await apiFetch('/students', {
      headers: {
        Authorization: `Basic ${token}`,
      },
    })

    // Redirection selon le rôle (ici, simple heuristique : "admin" ou autre)
    if (username.value.toLowerCase().includes('admin')) {
      router.push('/admin')
    } else {
      router.push('/viewer')
    }
  } catch (e: unknown) {
    error.value = 'Nom d\'utilisateur ou mot de passe invalide'
    auth.logout()
  } finally {
    loading.value = false
  }
}
</script>

<script lang="ts">
export default {
  name: 'AuthLogin',
}
</script>
