<template>
  <div class="min-h-screen bg-[#f8f9fa]">
    <!-- Hero Search -->
    <SearchBar
      title="Welcome."
      subtitle="Millions of movies, TV shows and people to discover. Explore now."
      placeholder="Search for a movie, tv show, person..."
      :backdropPath="heroBackdrop"
      @search="handleSearch"
      @liveSearch="handleLiveSearch"
    />

    <div class="mx-auto px-6 py-10">
      <!-- Search Results -->
      <template v-if="searchQuery || searchResults.length">
        <div class="flex items-center justify-between mb-6" style="max-width: 1300px; margin: 0 auto 24px;">
          <p class="text-gray-500 text-sm">
            <span v-if="loadingSearch" class="text-[#032541]">Searching...</span>
            <span v-else>
              Results for "<span class="text-[#032541] font-semibold">{{ searchQuery }}</span>"
            </span>
          </p>
          <button @click="clearSearch" class="text-[#01b4e4] hover:underline text-sm font-medium">Clear</button>
        </div>

        <!-- Loading skeletons -->
        <div v-if="loadingSearch" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px; max-width: 1300px; margin: 0 auto;">
          <div v-for="i in 10" :key="i" style="width: 150px; aspect-ratio: 2/3; background: #e5e7eb; border-radius: 8px;"></div>
        </div>

        <div v-else style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px; max-width: 1300px; margin: 0 auto;">
          <MovieCard
            v-for="item in searchResults"
            :key="item.id"
            :movieId="item.id"
            :posterPath="item.poster_path"
            :title="item.title || item.name"
            :rating="item.vote_average"
            :releaseDate="formatDate(item.release_date || item.first_air_date)"
            :mediaType="item.media_type || 'movie'"
          />
        </div>
      </template>

      <template v-else>
        <!-- Trending -->
        <section class="mb-12 mx-auto" style="width: 100%; max-width: 1300px; padding: 0 24px; margin: 0 auto;">
          <div class="flex flex-col items-center gap-3 mb-8 mt-4">
            <h2 class="text-[#000] text-2xl font-bold tracking-tight">Trending</h2>
            <div class="flex items-center gap-1 border-2 border-[#032541] rounded-full p-1">
              <button
                @click="trendingTab = 'today'"
                class="px-5 py-1.5 text-sm font-semibold rounded-full transition-all duration-200"
                :class="trendingTab === 'today' ? 'bg-[#032541] text-white' : 'text-[#032541] hover:bg-[#032541]/10'"
              >Today</button>
              <button
                @click="trendingTab = 'week'"
                class="px-5 py-1.5 text-sm font-semibold rounded-full transition-all duration-200"
                :class="trendingTab === 'week' ? 'bg-[#032541] text-white' : 'text-[#032541] hover:bg-[#032541]/10'"
              >This Week</button>
            </div>
          </div>

          <div v-if="loadingTrending" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px;">
            <div v-for="i in 10" :key="i" style="width: 150px; aspect-ratio: 2/3; background: #e5e7eb; border-radius: 8px;"></div>
          </div>

          <div v-else style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px;">
            <MovieCard
              v-for="movie in trending.slice(0, 10)"
              :key="movie.id"
              :movieId="movie.id"
              :posterPath="movie.poster_path"
              :title="movie.title || movie.name"
              :rating="movie.vote_average"
              :releaseDate="formatDate(movie.release_date || movie.first_air_date)"
              :mediaType="movie.media_type || 'movie'"
            />
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import MovieCard from '../components/MovieCard.vue'
import { getTrendingMovies, searchMulti } from '../services/tmdb'

const trending = ref([])
const loadingTrending = ref(false)
const loadingSearch = ref(false)
const heroBackdrop = ref(null)
const searchQuery = ref('')
const searchResults = ref([])
const trendingTab = ref('today')

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const handleLiveSearch = async (query) => {
  if (!query) {
    searchQuery.value = ''
    searchResults.value = []
    return
  }
  searchQuery.value = query
  loadingSearch.value = true
  try {
    const { data } = await searchMulti(query)
    searchResults.value = data.results.filter(r => r.media_type !== 'person')
  } finally {
    loadingSearch.value = false
  }
}

const handleSearch = async (query) => {
  searchQuery.value = query
  loadingSearch.value = true
  try {
    const { data } = await searchMulti(query)
    searchResults.value = data.results.filter(r => r.media_type !== 'person')
  } finally {
    loadingSearch.value = false
  }
}

const clearSearch = () => {
  searchQuery.value = ''
  searchResults.value = []
}

onMounted(async () => {
  loadingTrending.value = true
  try {
    const { data } = await getTrendingMovies()
    trending.value = data.results
    if (data.results[0]?.backdrop_path) heroBackdrop.value = data.results[0].backdrop_path
  } finally {
    loadingTrending.value = false
  }
})
</script>
