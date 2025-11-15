<template>
  <div class="login-page">
    <form class="login-form" @submit.prevent="onLogin">
      <h1>Connexion</h1>
      <div class="form-group">
        <label for="username">Nom d'utilisateur</label>
        <input id="username" v-model="username" type="text" autocomplete="username" required />
      </div>
      <div class="form-group">
        <label for="password">Mot de passe</label>
        <input
          id="password"
          v-model="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </div>
      <div v-if="error" class="error">{{ error }}</div>
      <button class="btn" type="submit" :disabled="loading">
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

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f6f8fa;
}
.login-form {
  background: #fff;
  padding: 2.5rem 2rem 2rem 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 16px #0001;
  min-width: 320px;
  max-width: 95vw;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}
.login-form h1 {
  margin-bottom: 1rem;
  color: #1976d2;
  text-align: center;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
input[type='text'],
input[type='password'] {
  padding: 0.5rem 0.7rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
}
.btn {
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.7rem 1.5rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s;
}
.btn:disabled {
  background: #aaa;
  cursor: not-allowed;
}
.error {
  color: #d32f2f;
  background: #fdecea;
  border-radius: 4px;
  padding: 0.5rem 0.7rem;
  margin-bottom: 0.5rem;
  text-align: center;
  font-size: 0.98rem;
}
</style>
