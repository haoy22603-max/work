import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CoursesView from '../views/CoursesView.vue'
import TodosView from '../views/TodosView.vue'
import ProfileView from '../views/ProfileView.vue'

// 四个路由分别对应四个页面模块
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/courses', name: 'courses', component: CoursesView },
  { path: '/todos', name: 'todos', component: TodosView },
  { path: '/profile', name: 'profile', component: ProfileView }
]

const router = createRouter({
  // 使用 hash 路由：打包后直接打开或刷新子页面也不会 404
  history: createWebHashHistory(),
  routes
})

export default router
