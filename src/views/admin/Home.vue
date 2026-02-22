<template>
  <section class="max-w-4xl mx-auto my-8 p-6">
    <h1 class="text-2xl font-bold text-brand-700 mb-6">Tableau de bord Administrateur</h1>
    <div class="flex flex-wrap gap-6 mt-4">
      <router-link class="flex-1 min-w-[220px] bg-neutral-800 rounded-xl shadow p-6 no-underline hover:shadow-lg hover:bg-brand-50 transition flex flex-col items-start" to="/admin/students">
        <h2 class="text-lg font-semibold mb-2 text-strong">Gestion des élèves</h2>
        <p class="text-neutral-500">Ajouter, modifier ou supprimer les élèves.</p>
      </router-link>
      <router-link class="flex-1 min-w-[220px] bg-neutral-800 rounded-xl shadow p-6 no-underline hover:shadow-lg hover:bg-brand-50 transition flex flex-col items-start" to="/admin/classes">
        <h2 class="text-lg font-semibold mb-2 text-strong">Gestion des classes</h2>
        <p class="text-neutral-500">Créer, modifier ou supprimer les classes.</p>
      </router-link>
      <router-link class="flex-1 min-w-[220px] bg-neutral-800 rounded-xl shadow p-6 no-underline hover:shadow-lg hover:bg-brand-50 transition flex flex-col items-start" to="/admin/grades">
        <h2 class="text-lg font-semibold mb-2 text-strong">Gestion des notes</h2>
        <p class="text-neutral-500">Ajouter, modifier ou supprimer les notes des élèves.</p>
      </router-link>
      <router-link class="flex-1 min-w-[220px] bg-neutral-800 rounded-xl shadow p-6 no-underline hover:shadow-lg hover:bg-brand-50 transition flex flex-col items-start" to="/admin/subjects">
        <h2 class="text-lg font-semibold mb-2 text-strong">Gestion des matières</h2>
        <p class="text-neutral-500">Ajouter, modifier ou supprimer les matières.</p>
      </router-link>
    </div>
  </section>
  <router-view />
</template>

<script setup lang="ts"></script>

<script lang="ts">
export default {
  name: 'AdminHome',
}
</script>
