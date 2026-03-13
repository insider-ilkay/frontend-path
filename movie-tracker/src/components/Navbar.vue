<template>
  <nav style="position: fixed; top: 0; left: 0; right: 0; z-index: 50; height: 64px; background-color: #032541; display: flex; align-items: center;">
    <div style="max-width: 1300px; width: 100%; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; gap: 16px;">

      <!-- Logo -->
      <RouterLink to="/" style="flex-shrink: 0; text-decoration: none; display: flex; align-items: center;">
        <div style="background: linear-gradient(to right, #90cea1, #01b4e4); border-radius: 4px; padding: 5px 12px;">
          <span style="color: #032541; font-weight: 800; font-size: 15px; letter-spacing: 0.5px;">CineTrack</span>
        </div>
      </RouterLink>

      <!-- Nav Links -->
      <div style="display: flex; align-items: center; gap: 4px;">
        <RouterLink
          to="/movies"
          style="color: white; font-size: 14px; font-weight: 600; padding: 6px 12px; border-radius: 4px; text-decoration: none; white-space: nowrap; transition: color 0.2s;"
          @mouseenter="e => e.target.style.color = '#01b4e4'"
          @mouseleave="e => e.target.style.color = 'white'"
        >Movies</RouterLink>
        <RouterLink
          to="/tv"
          style="color: white; font-size: 14px; font-weight: 600; padding: 6px 12px; border-radius: 4px; text-decoration: none; white-space: nowrap; transition: color 0.2s;"
          @mouseenter="e => e.target.style.color = '#01b4e4'"
          @mouseleave="e => e.target.style.color = 'white'"
        >TV Shows</RouterLink>
      </div>

      <div style="flex: 1;"></div>

      <!-- Search area -->
      <div style="display: flex; align-items: center; gap: 8px;">
        <template v-if="searchOpen">
          <input
            ref="searchInput"
            v-model="searchQuery"
            @keydown.enter="submitSearch"
            @keydown.esc="closeSearch"
            type="text"
            placeholder="Search movies, TV shows..."
            style="width: 280px; padding: 7px 14px; font-size: 14px; color: #333; background: white; border: none; border-radius: 4px 0 0 4px; outline: none;"
          />
          <button
            @click="submitSearch"
            style="padding: 7px 14px; background: #01b4e4; color: white; border: none; cursor: pointer; display: flex; align-items: center; border-radius: 0 4px 4px 0;"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
          <button
            @click="closeSearch"
            style="background: none; border: none; cursor: pointer; color: rgba(255,255,255,0.7); padding: 4px; display: flex; align-items: center;"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </template>

        <button
          v-else
          @click="openSearch"
          style="background: none; border: none; cursor: pointer; color: white; padding: 4px; display: flex; align-items: center;"
          @mouseenter="e => e.currentTarget.style.color = '#01b4e4'"
          @mouseleave="e => e.currentTarget.style.color = 'white'"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </button>
      </div>

    </div>
  </nav>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

const openSearch = async () => {
  searchOpen.value = true
  await nextTick()
  searchInput.value?.focus()
}

const closeSearch = () => {
  searchOpen.value = false
  searchQuery.value = ''
}

const submitSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/', query: { q: searchQuery.value.trim() } })
    closeSearch()
  }
}
</script>
