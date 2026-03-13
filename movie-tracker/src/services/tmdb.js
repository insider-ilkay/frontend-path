import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'en-US',
  },
})

export const IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE
export const BACKDROP_BASE = import.meta.env.VITE_TMDB_BACKDROP_BASE

export const getPopularMovies = (page = 1) =>
  api.get('/movie/popular', { params: { page } })

export const getTopRatedMovies = (page = 1) =>
  api.get('/movie/top_rated', { params: { page } })

export const getPopularTV = (page = 1) =>
  api.get('/tv/popular', { params: { page } })

export const getTopRatedTV = (page = 1) =>
  api.get('/tv/top_rated', { params: { page } })

export const searchMulti = (query, page = 1) =>
  api.get('/search/multi', { params: { query, page } })

export const getTrendingMovies = () =>
  api.get('/trending/movie/week')
