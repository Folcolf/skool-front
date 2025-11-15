<template>
  <section class="admin-home">
    <h1>Tableau de bord Administrateur</h1>
    <div class="dashboard-cards">
      <router-link class="dashboard-card" to="/admin/students">
        <h2>Gestion des élèves</h2>
        <p>Ajouter, modifier ou supprimer les élèves.</p>
      </router-link>
      <router-link class="dashboard-card" to="/admin/classes">
        <h2>Gestion des classes</h2>
        <p>Créer, modifier ou supprimer les classes.</p>
      </router-link>
      <router-link class="dashboard-card" to="/admin/grades">
        <h2>Gestion des notes</h2>
        <p>Ajouter, modifier ou supprimer les notes des élèves.</p>
      </router-link>
      <router-link class="dashboard-card" to="/admin/subjects">
        <h2>Gestion des matières</h2>
        <p>Ajouter, modifier ou supprimer les matières.</p>
      </router-link>
    </div>
  </section>
</template>

<script setup lang="ts">
// Pas de logique spécifique pour la page d'accueil admin pour l'instant
</script>

<script lang="ts">
export default {
  name: 'AdminHome',
}
</script>

<style scoped>
.admin-home {
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;
}

.dashboard-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 2rem;
}

.dashboard-card {
  flex: 1 1 250px;
  min-width: 220px;
  background: #f6f8fa;
  border-radius: 12px;
  box-shadow: 0 2px 8px #0001;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.dashboard-card:hover {
  box-shadow: 0 4px 16px #0002;
  transform: translateY(-2px) scale(1.02);
  background: #e9eef3;
}

.dashboard-card h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.3rem;
}

.dashboard-card p {
  margin: 0;
  color: #555;
  font-size: 1rem;
}
</style>
