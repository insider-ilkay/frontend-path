<template>
  <div
    class="group"
    style="width: 150px; cursor: pointer; transition: transform 0.2s;"
    @mouseenter="e => e.currentTarget.style.transform = 'translateY(-4px)'"
    @mouseleave="e => e.currentTarget.style.transform = 'translateY(0)'"
  >
    <!-- Poster -->
    <div
      style="position: relative; aspect-ratio: 2/3; border-radius: 8px; overflow: hidden; background: #e5e7eb; box-shadow: 0 2px 10px rgba(0,0,0,0.15);"
    >
      <img
        v-if="posterUrl"
        :src="posterUrl"
        :alt="title"
        style="width: 100%; height: 100%; object-fit: cover; display: block;"
        loading="lazy"
      />
      <div
        v-else
        style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: #9ca3af;"
      >
        <svg width="40" height="40" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 16H4V6h16v13z"/>
        </svg>
      </div>

      <!-- Favourite star button — top right -->
      <button
        @click.stop="toggleFavourite({ id: movieId, title, posterPath, mediaType })"
        style="position: absolute; top: 6px; right: 6px; background: rgba(0,0,0,0.55); border: none; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s; padding: 0;"
        @mouseenter="e => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'"
        @mouseleave="e => e.currentTarget.style.background = 'rgba(0,0,0,0.55)'"
        :title="isFavourite(movieId) ? 'Remove from favourites' : 'Add to favourites'"
      >
        <!-- Filled star -->
        <svg v-if="isFavourite(movieId)" width="16" height="16" viewBox="0 0 24 24" fill="#f5c518">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
        <!-- Empty star -->
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      </button>

      <!-- Rating Badge — bottom left overlapping -->
      <div style="position: absolute; bottom: -14px; left: 10px; background: #081c22; border-radius: 50%; padding: 2px;">
        <RatingBadge :rating="rating" />
      </div>
    </div>

    <!-- Info -->
    <div style="padding: 22px 4px 8px 4px;">
      <h3 style="font-size: 14px; font-weight: 700; color: #000; line-height: 1.3; margin-bottom: 2px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
        {{ title }}
      </h3>
      <p style="font-size: 13px; color: #6b7280;">{{ releaseDate }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import RatingBadge from './RatingBadge.vue'
import { IMAGE_BASE } from '../services/tmdb'
import { useFavourites } from '../composables/useFavourites'

const props = defineProps({
  movieId: { type: Number, default: null },
  posterPath: String,
  title: String,
  rating: Number,
  releaseDate: String,
  mediaType: { type: String, default: 'movie' },
})

const { isFavourite, toggleFavourite } = useFavourites()

const posterUrl = computed(() =>
  props.posterPath ? `${IMAGE_BASE}${props.posterPath}` : null
)
</script>
