<template>
  <div class="max-w-3xl mx-auto my-8 p-8 bg-neutral-900 rounded-xl shadow">
    <h2 class="text-2xl font-bold text-brand-700 mb-6">Gestion des notes</h2>
    <div v-if="loading" class="text-center text-neutral-400">Chargement...</div>
    <div v-else>
      <div v-if="grades.length === 0" class="text-center text-neutral-400 italic">Aucune note trouvée.</div>
      <table v-else class="w-full border-collapse mb-8">
        <thead>
          <tr>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Élève</th>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Matière</th>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Note</th>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Coefficient</th>
            <th class="bg-neutral-800 p-3 text-left text-neutral-100">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="grade in grades" :key="grade.id">
            <td class="p-3 border-b border-neutral-700">{{ grade.student.lastName }} {{ grade.student.firstName }}</td>
            <td class="p-3 border-b border-neutral-700">{{ grade.subject.name }}</td>
            <td class="p-3 border-b border-neutral-700">{{ grade.value }}</td>
            <td class="p-3 border-b border-neutral-700">{{ grade.subject.coefficient }}</td>
            <td class="p-3 border-b border-neutral-700">
              <button class="text-error-500 hover:underline" @click="removeGrade(grade.id)">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="grades.length" class="text-right text-neutral-400 text-sm">Total : {{ grades.length }} note(s)</div>
    </div>
  </div>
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
