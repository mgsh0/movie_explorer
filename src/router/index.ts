import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import MovieView from '@/views/MovieView.vue'
import SearchView from '@/views/SearchView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/movie/:id', name: 'movie', component: MovieView },
    { path: '/search', name: 'search', component: SearchView },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
    { path: '/:pathMatch(.*)*', name: '404', component: NotFoundView },
  ],
})

export default router
