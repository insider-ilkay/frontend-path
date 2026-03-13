<template>
  <div
    class="relative w-full overflow-hidden"
    style="min-height: 600px; display: flex; align-items: center;"
  >
    <!-- Backdrop image layer -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      :style="backdropImageStyle"
    ></div>

    <!-- Gradient overlay -->
    <div
      class="absolute inset-0"
      style="background: linear-gradient(105deg, rgba(3,37,65,0.92) 0%, rgba(3,37,65,0.70) 40%, rgba(1,100,160,0.45) 70%, rgba(1,180,228,0.25) 100%);"
    ></div>

    <!-- Content -->
    <div class="relative z-10 w-full max-w-[1300px] mx-auto px-6 py-16 text-center">
      <h2
        class="text-white font-bold mb-1"
        style="font-size: 2.6rem; text-shadow: 0 2px 16px rgba(0,0,0,0.5); letter-spacing: -0.5px;"
      >
        {{ title }}
      </h2>
      <p
        class="text-white font-medium mb-8"
        style="font-size: 1.1rem; text-shadow: 0 1px 8px rgba(0,0,0,0.5); opacity: 0.92;"
      >
        {{ subtitle }}
      </p>

      <!-- Search bar -->
      <div
        class="relative flex overflow-hidden"
        style="max-width: 680px; border-radius: 40px; box-shadow: 0 4px 24px rgba(0,0,0,0.3); margin: auto;"
      >
        <input
          v-model="query"
          @input="onInput"
          @keydown.enter="handleSearch"
          type="text"
          :placeholder="placeholder"
          style="flex: 1; padding: 16px 20px; font-size: 15px; color: #333; background: #fff; border: none; outline: none; min-width: 0;"
        />
        <button
          @click="handleSearch"
          style="padding: 16px 32px; font-weight: 700; font-size: 15px; color: #fff; background: linear-gradient(to right, #90cea1, #01b4e4); border: none; cursor: pointer; flex-shrink: 0; transition: opacity 0.2s;"
          @mouseenter="e => e.target.style.opacity = '0.88'"
          @mouseleave="e => e.target.style.opacity = '1'"
        >
          Search
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { BACKDROP_BASE } from '../services/tmdb'

const props = defineProps({
  title: { type: String, default: 'Welcome.' },
  subtitle: { type: String, default: 'Millions of movies, TV shows and people to discover. Explore now.' },
  placeholder: { type: String, default: 'Search for a movie, tv show, person...' },
  backdropPath: { type: String, default: null },
})

const emit = defineEmits(['search', 'liveSearch'])
const query = ref('')
let debounceTimer = null

const onInput = () => {
  clearTimeout(debounceTimer)
  if (query.value.trim().length >= 3) {
    debounceTimer = setTimeout(() => {
      emit('liveSearch', query.value.trim())
    }, 500)
  } else {
    emit('liveSearch', '')
  }
}

const handleSearch = () => {
  clearTimeout(debounceTimer)
  if (query.value.trim()) emit('search', query.value.trim())
}

const backdropImageStyle = computed(() => {
  if (props.backdropPath) {
    return {
      backgroundImage: `url(${BACKDROP_BASE}${props.backdropPath})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center top',
    }
  }
  return {
    background: 'linear-gradient(135deg, #032541 0%, #1a6e9e 100%)',
  }
})
</script>
