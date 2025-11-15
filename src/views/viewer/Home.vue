<template>
  <div class="viewer-home">
    <h1>Bienvenue sur Skool 👋</h1>
    <p>
      Cette plateforme vous permet de consulter vos notes, vos moyennes et vos informations de
      classe.
    </p>
    <div class="actions">
      <router-link to="/viewer/grades" class="btn">Voir mes notes</router-link>
      <router-link to="/viewer/profile" class="btn">Mon profil</router-link>
      <router-link to="/viewer/class" class="btn">Ma classe</router-link>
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
.viewer-home {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem 1.5rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0001;
  text-align: center;
}
.viewer-home h1 {
  margin-bottom: 1rem;
  color: #1976d2;
}
.viewer-home .actions {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.viewer-home .btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #1976d2;
  color: #fff;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.2s;
}
.viewer-home .btn:hover {
  background: #125ea2;
}
</style>
