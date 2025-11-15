<template>
  <section class="admin-grades">
    <h1>Gestion des notes</h1>

    <div class="actions">
      <button class="btn" @click="showAddModal = true">Ajouter une note</button>
    </div>

    <table class="grades-table">
      <thead>
        <tr>
          <th>Élève</th>
          <th>Matière</th>
          <th>Valeur</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="grade in grades" :key="grade.id">
          <td>{{ grade.student.firstName }} {{ grade.student.lastName }}</td>
          <td>{{ grade.subject.name }}</td>
          <td>{{ grade.value }}</td>
          <td>
            <button class="btn btn-danger" @click="deleteGrade(grade.id)">Supprimer</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal d'ajout de note -->
    <div v-if="showAddModal" class="modal-backdrop">
      <div class="modal">
        <h2>Ajouter une note</h2>
        <form @submit.prevent="submitAdd">
          <label>
            Élève :
            <select v-model="form.studentId" required>
              <option value="" disabled>Choisir un élève</option>
              <option v-for="student in students" :key="student.id" :value="student.id">
                {{ student.firstName }} {{ student.lastName }}
              </option>
            </select>
          </label>
          <label>
            Matière :
            <select v-model="form.subjectId" required>
              <option value="" disabled>Choisir une matière</option>
              <option v-for="subject in subjects" :key="subject.id" :value="subject.id">
                {{ subject.name }}
              </option>
            </select>
          </label>
          <label>
            Note :
            <input
              type="number"
              v-model.number="form.value"
              min="0"
              max="20"
              step="0.01"
              required
            />
          </label>
          <div class="modal-actions">
            <button class="btn" type="submit">Ajouter</button>
            <button class="btn btn-secondary" type="button" @click="showAddModal = false">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { GradeService } from '@/api/services/grade';
import { StudentService } from '@/api/services/student';
import { getSubjects } from '@/api/services/subject';
import type { Grade } from '@/api/interfaces/Grade';
import type { Student } from '@/api/interfaces/Student';
import type { Subject } from '@/api/interfaces/Subject';

const grades = ref<Grade[]>([]);
const students = ref<Student[]>([]);
const subjects = ref<Subject[]>([]);
const showAddModal = ref(false);
const form = ref<{ studentId: number | ''; subjectId: number | ''; value: number | '' }>({
  studentId: '',
  subjectId: '',
  value: '',
});

async function fetchAll() {
  grades.value = await GradeService.list();
  students.value = await StudentService.list();
  subjects.value = await getSubjects();
}

async function deleteGrade(id: number) {
  if (confirm('Supprimer cette note ?')) {
    await GradeService.remove(id);
    await fetchAll();
  }
}

async function submitAdd() {
  if (!form.value.studentId || !form.value.subjectId || form.value.value === '') {return;}
  const student = students.value.find((s) => s.id === Number(form.value.studentId));
  const subject = subjects.value.find((s) => s.id === Number(form.value.subjectId));
  if (!student || !subject) {return;}

  await GradeService.create({
    value: Number(form.value.value),
    student,
    subject,
  });
  showAddModal.value = false;
  form.value = { studentId: '', subjectId: '', value: '' };
  await fetchAll();
}

onMounted(fetchAll);
</script>

<style scoped>
.admin-grades {
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0001;
}
.actions {
  margin-bottom: 1.5rem;
  text-align: right;
}
.btn {
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1.2rem;
  font-weight: 500;
  cursor: pointer;
  margin-right: 0.5rem;
  transition: background 0.2s;
}
.btn:hover {
  background: #125ea2;
}
.btn-danger {
  background: #e53935;
}
.btn-danger:hover {
  background: #b71c1c;
}
.btn-secondary {
  background: #aaa;
}
.grades-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 2rem;
}
.grades-table th,
.grades-table td {
  padding: 0.7rem 1rem;
  border-bottom: 1px solid #eee;
  text-align: left;
}
.grades-table th {
  background: #f6f8fa;
}
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #0006;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}
.modal {
  background: #fff;
  padding: 2rem 2.5rem;
  border-radius: 10px;
  min-width: 320px;
  max-width: 95vw;
  box-shadow: 0 4px 24px #0002;
}
.modal label {
  display: block;
  margin-bottom: 1rem;
}
.modal input,
.modal select {
  width: 100%;
  padding: 0.4rem 0.6rem;
  margin-top: 0.3rem;
  border-radius: 4px;
  border: 1px solid #ccc;
}
.modal-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}
</style>
