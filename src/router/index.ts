import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

// Admin
import AdminHome from '@/views/admin/Home.vue'
import AdminGradesList from '@/views/admin/grades/GradesList.vue'

// Viewer
import ViewerHome from '@/views/viewer/Home.vue'
import ViewerGradesList from '@/views/viewer/grades/GradesList.vue'

// Lazy-load stubs for future pages (students, classes, etc.)
const AdminStudents = () =>
  import('@/views/admin/students/StudentsList.vue').catch(() => ({
    template: '<div>Non implémenté</div>',
  }))
const AdminClasses = () =>
  import('@/views/admin/classes/ClassesList.vue').catch(() => ({
    template: '<div>Non implémenté</div>',
  }))
const AdminSubjects = () =>
  import('@/views/admin/subjects/SubjectsList.vue').catch(() => ({
    template: '<div>Non implémenté</div>',
  }))

const ViewerProfile = { template: '<div>Profil élève (à implémenter)</div>' }
const ViewerClass = { template: '<div>Ma classe (à implémenter)</div>' }

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
  },
  {
    path: '/',
    redirect: '/viewer',
  },
  // Admin routes
  {
    path: '/admin',
    component: AdminHome,
    children: [
      {
        path: '',
        name: 'AdminHome',
        component: AdminHome,
      },
      {
        path: 'grades',
        name: 'AdminGrades',
        component: AdminGradesList,
      },
      {
        path: 'students',
        name: 'AdminStudents',
        component: AdminStudents,
      },
      {
        path: 'classes',
        name: 'AdminClasses',
        component: AdminClasses,
      },
      {
        path: 'subjects',
        name: 'AdminSubjects',
        component: AdminSubjects,
      },
    ],
  },
  // Viewer routes
  {
    path: '/viewer',
    component: ViewerHome,
    children: [
      {
        path: '',
        name: 'ViewerHome',
        component: ViewerHome,
      },
      {
        path: 'grades',
        name: 'ViewerGrades',
        component: ViewerGradesList,
      },
      {
        path: 'profile',
        name: 'ViewerProfile',
        component: ViewerProfile,
      },
      {
        path: 'class',
        name: 'ViewerClass',
        component: ViewerClass,
      },
    ],
  },
  // Fallback
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
