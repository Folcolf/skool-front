<template>
  <div class="grades-viewer">
    <h2>Mes notes</h2>
    <div v-if="loading" class="loading">Chargement...</div>
    <div v-else>
      <div v-if="grades.length === 0" class="empty">Aucune note trouvée.</div>
      <table v-else class="grades-table">
        <thead>
          <tr>
            <th>Matière</th>
            <th>Note</th>
            <th>Coefficient</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="grade in grades" :key="grade.id">
            <td>{{ grade.subject.name }}</td>
            <td>{{ grade.value }}</td>
            <td>{{ grade.subject.coefficient }}</td>
          </tr>
        </tbody>
      </table>
      <div v-if="Object.keys(averages).length" class="averages">
        <h3>Moyennes par matière</h3>
        <ul>
          <li v-for="(avg, subject) in averages" :key="subject">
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
.grades-viewer {
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem 1.5rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0001;
}
h2 {
  color: #1976d2;
  margin-bottom: 1.5rem;
}
.loading {
  text-align: center;
  color: #888;
}
.empty {
  text-align: center;
  color: #888;
  font-style: italic;
}
.grades-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 2rem;
}
.grades-table th,
.grades-table td {
  border: 1px solid #e0e0e0;
  padding: 0.75rem 1rem;
  text-align: left;
}
.grades-table th {
  background: #f6f8fa;
}
.averages {
  margin-top: 2rem;
}
.averages h3 {
  margin-bottom: 0.5rem;
  color: #1976d2;
}
.averages ul {
  list-style: none;
  padding: 0;
}
.averages li {
  margin-bottom: 0.25rem;
}
</style>
