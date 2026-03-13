import { reactive, watch } from 'vue'

const state = reactive({
  favourites: JSON.parse(localStorage.getItem('tmdb_favourites') || '[]'),
})

watch(
  () => state.favourites,
  (val) => localStorage.setItem('tmdb_favourites', JSON.stringify(val)),
  { deep: true }
)

export function useFavourites() {
  const isFavourite = (id) => state.favourites.some((f) => f.id === id)

  const toggleFavourite = (item) => {
    const idx = state.favourites.findIndex((f) => f.id === item.id)
    if (idx === -1) {
      state.favourites.push(item)
    } else {
      state.favourites.splice(idx, 1)
    }
  }

  return { favourites: state.favourites, isFavourite, toggleFavourite }
}
