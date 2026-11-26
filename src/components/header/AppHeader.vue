<script setup lang="ts">
import { ref } from 'vue'

const search = ref('')
</script>

<template>
  <header class="header">
    <div class="container">
      <div class="header-search">
        <input
          v-model="search"
          type="search"
          placeholder="Поиск"
          aria-label="Поиск фильмов"
          class="header-search__input"
        />
      </div>
      <nav class="header-nav">
        <RouterLink to="/" class="header-nav__link">Главная</RouterLink>

        <RouterLink to="/favorites" class="header-nav__link">Избранное</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  width: 100%;
  height: 60px;
  position: sticky;
  align-items: center;
  top: 0;
  z-index: 10;
  background-color: #032541;
  display: grid;
}

.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
}

.header-search {
  width: 30%;
  height: 28px;
}

.header-search__input {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  border: none;
  font-size: 16px;
}

.header-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.header-nav__link {
  font-size: 18px;
  color: white;
  text-decoration: none;
}

.header-nav__link:hover {
  text-decoration: underline;
}

.header-nav__link.router-link-exact-active {
  background: linear-gradient(90deg, #c0fecf 0, #1ed5a9);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
