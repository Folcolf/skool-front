<template>
  <div class="max-w-xl mx-auto my-12 p-8 bg-neutral-900 rounded-xl shadow text-center">
    <h1 class="mb-4 text-3xl font-bold text-brand-700">Bienvenue sur Skool 👋</h1>
    <p class="text-neutral-500 mb-8">Cette plateforme vous permet de consulter vos notes, vos moyennes et vos informations de classe.</p>
    <div class="flex flex-col gap-4 items-center">
      <router-link to="/viewer/grades" class="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-700 transition">Voir mes notes</router-link>
      <router-link to="/viewer/profile" class="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-700 transition">Mon profil</router-link>
      <router-link to="/viewer/class" class="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-700 transition">Ma classe</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
// Ici, on pourrait ajouter des hooks pour charger des infos de l'élève si besoin
</script>

<script lang="ts">
export default {
  name: 'ViewerHome',
}
</script>

<style scoped>
</style>
