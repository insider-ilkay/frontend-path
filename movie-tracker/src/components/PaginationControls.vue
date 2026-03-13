<template>
  <div class="flex items-center justify-center gap-1.5 mt-12 flex-wrap">
    <button
      @click="$emit('change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="px-3 py-2 rounded text-sm font-medium border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    >
      &larr;
    </button>

    <template v-for="page in visiblePages" :key="page">
      <span v-if="page === '...'" class="px-2 py-2 text-gray-400 text-sm">…</span>
      <button
        v-else
        @click="$emit('change', page)"
        class="w-9 h-9 rounded text-sm font-semibold border transition-colors"
        :style="page === currentPage
          ? 'background:#032541; color:white; border-color:#032541;'
          : 'background:white; color:#333; border-color:#e0e0e0;'"
        :class="page !== currentPage ? 'hover:bg-gray-50' : ''"
      >
        {{ page }}
      </button>
    </template>

    <button
      @click="$emit('change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="px-3 py-2 rounded text-sm font-medium border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    >
      &rarr;
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})

defineEmits(['change'])

const visiblePages = computed(() => {
  const total = Math.min(props.totalPages, 500)
  const current = props.currentPage
  const pages = []

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
    return pages
  }

  pages.push(1)
  if (current > 3) pages.push('...')
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i)
  }
  if (current < total - 2) pages.push('...')
  pages.push(total)

  return pages
})
</script>
