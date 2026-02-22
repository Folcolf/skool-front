<template>
  <div class="max-w-2xl mx-auto my-8 p-8 bg-neutral-900 rounded-xl shadow">
    <h2 class="text-2xl font-bold text-brand-700 mb-6">Mes notes</h2>
    <div v-if="loading" class="text-center text-neutral-400">Chargement...</div>
    <div v-else>
      <div v-if="grades.length === 0" class="text-center text-neutral-400 italic">Aucune note trouvée.</div>
      <table v-else class="w-full border-collapse mb-8">
        <thead>
          <tr>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Matière</th>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Note</th>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Coefficient</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="grade in grades" :key="grade.id">
            <td class="p-3 border-b border-neutral-700">{{ grade.subject.name }}</td>
            <td class="p-3 border-b border-neutral-700">{{ grade.value }}</td>
            <td class="p-3 border-b border-neutral-700">{{ grade.subject.coefficient }}</td>
          </tr>
        </tbody>
      </table>
      <div v-if="Object.keys(averages).length" class="mt-8">
        <h3 class="mb-2 text-lg font-semibold text-brand-700">Moyennes par matière</h3>
        <ul class="list-none p-0">
          <li v-for="(avg, subject) in averages" :key="subject" class="mb-1 text-neutral-200">
            {{ subject }} : <strong>{{ avg.toFixed(2) }}</strong>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { StudentService } from '@/api/services/student'
import { useAuthStore } from '@/store/auth'
import type { Grade } from '@/api/interfaces/Grade'

const grades = ref<Grade[]>([])
const averages = ref<Record<string, number>>({})
const loading = ref(true)

const auth = useAuthStore()

async function fetchGradesAndAverages() {
  loading.value = true
  try {
    // On suppose que l'id de l'élève est stocké dans le store après login
    // Sinon, il faut l'ajouter lors de l'authentification
    const studentId = Number(auth.username) || 0
    if (!studentId) {
      grades.value = []
      averages.value = {}
      loading.value = false
      return
    }
    grades.value = await StudentService.grades(studentId)
    averages.value = await StudentService.averages(studentId)
  } catch {
    grades.value = []
    averages.value = {}
  } finally {
    loading.value = false
  }
}

onMounted(fetchGradesAndAverages)
</script>

<style scoped>
</style>
