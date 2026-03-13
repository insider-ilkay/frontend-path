<template>
  <div class="min-h-screen bg-[#f8f9fa]">
    <SearchBar
      title="TV Shows"
      subtitle="Discover popular and top-rated television series."
      placeholder="Search for a TV show..."
      @search="handleSearch"
    />

    <div class="max-w-[1300px] mx-auto px-6 py-10">
      <!-- Header row -->
      <div class="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h2 class="text-[#000] text-xl font-bold">
          {{ activeTab === 'popular' ? 'Popular TV Shows' : 'Top Rated TV Shows' }}
        </h2>
        <CategoryTabs :tabs="tabs" v-model="activeTab" />
      </div>

      <!-- Loading skeletons -->
      <div v-if="loading" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px;">
        <div v-for="i in 20" :key="i" style="width: 150px; aspect-ratio: 2/3; background: #e5e7eb; border-radius: 8px; animation: pulse 2s cubic-bezier(0.4,0,0.6,1) infinite;"></div>
      </div>

      <!-- Search Results -->
      <template v-else-if="searchResults.length">
        <p style="color: #6b7280; font-size: 14px; margin-bottom: 24px;">
          Results for "<span style="color: #032541; font-weight: 600;">{{ searchQuery }}</span>"
          <button @click="clearSearch" style="margin-left: 12px; color: #01b4e4; background: none; border: none; cursor: pointer; font-size: 12px; text-decoration: underline; font-weight: 500;">Clear</button>
        </p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px;">
          <MovieCard
            v-for="item in searchResults"
            :key="item.id"
            :posterPath="item.poster_path"
            :title="item.name || item.title"
            :rating="item.vote_average"
            :releaseDate="formatDate(item.first_air_date)"
          />
        </div>
      </template>

      <!-- Grid -->
      <template v-else>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; row-gap: 32px;">
          <MovieCard
            v-for="show in shows"
            :key="show.id"
            :posterPath="show.poster_path"
            :title="show.name"
            :rating="show.vote_average"
            :releaseDate="formatDate(show.first_air_date)"
          />
        </div>
        <PaginationControls :currentPage="currentPage" :totalPages="totalPages" @change="changePage" />
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import CategoryTabs from '../components/CategoryTabs.vue'
import MovieCard from '../components/MovieCard.vue'
import PaginationControls from '../components/PaginationControls.vue'
import { getPopularTV, getTopRatedTV, searchMulti } from '../services/tmdb'

const tabs = [
  { label: 'Popular', value: 'popular' },
  { label: 'Top Rated', value: 'top_rated' },
]

const activeTab = ref('popular')
const shows = ref([])
const currentPage = ref(1)
const totalPages = ref(1)
const loading = ref(false)
const searchQuery = ref('')
const searchResults = ref([])

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const fetchShows = async () => {
  loading.value = true
  searchResults.value = []
  searchQuery.value = ''
  try {
    const fn = activeTab.value === 'popular' ? getPopularTV : getTopRatedTV
    const { data } = await fn(currentPage.value)
    shows.value = data.results
    totalPages.value = data.total_pages
  } finally {
    loading.value = false
  }
}

const handleSearch = async (query) => {
  loading.value = true
  searchQuery.value = query
  try {
    const { data } = await searchMulti(query)
    searchResults.value = data.results.filter(r => r.media_type === 'tv')
  } finally {
    loading.value = false
  }
}

const clearSearch = () => { searchResults.value = []; searchQuery.value = '' }

const changePage = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(activeTab, () => { currentPage.value = 1; fetchShows() })
watch(currentPage, fetchShows)
onMounted(fetchShows)
</script>
