import { createRouter, createWebHistory } from 'vue-router'

const Home = () => import('../views/Home.vue')
const PostDetail = () => import('../views/PostDetail.vue')
const NotFound = () => import('../views/NotFound.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/post/:id([a-zA-Z0-9-]+)',
    name: 'PostDetail',
    component: PostDetail,
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router