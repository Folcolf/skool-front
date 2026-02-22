<template>
  <div class="max-w-xl mx-auto my-12 p-8 bg-neutral-900 rounded-xl shadow text-center">
    <h1 class="mb-4 text-3xl font-bold text-brand-700">Bienvenue sur Skool 👋</h1>
    <p class="text-neutral-500 mb-8">Plateforme de gestion scolaire pour administrateurs et élèves.</p>
    <div class="flex flex-col gap-4 items-center">
      <router-link to="/login" class="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-700 transition">Connexion</router-link>
      <router-link to="/admin" class="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-700 transition">Espace Admin</router-link>
      <router-link to="/viewer" class="inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-700 transition">Espace Élève</router-link>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
