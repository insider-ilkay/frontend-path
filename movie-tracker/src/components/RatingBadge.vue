<template>
  <div class="relative w-10 h-10">
    <svg class="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
      <circle
        cx="18" cy="18" r="15.9"
        fill="none"
        stroke="#1f2937"
        stroke-width="3"
      />
      <circle
        cx="18" cy="18" r="15.9"
        fill="none"
        :stroke="ratingColor"
        stroke-width="3"
        stroke-linecap="round"
        :stroke-dasharray="`${circumference} ${circumference}`"
        :stroke-dashoffset="dashOffset"
        style="transition: stroke-dashoffset 0.5s ease"
      />
    </svg>
    <div class="absolute inset-0 flex items-center justify-center">
      <span class="text-[10px] font-bold text-white leading-none">{{ displayRating }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: {
    type: Number,
    default: 0,
  },
})

const circumference = 2 * Math.PI * 15.9

const dashOffset = computed(() => {
  const percent = (props.rating / 10) * 100
  return circumference - (percent / 100) * circumference
})

const ratingColor = computed(() => {
  if (props.rating >= 7) return '#21d07a'
  if (props.rating >= 5) return '#d2d531'
  return '#db2360'
})

const displayRating = computed(() => {
  return props.rating ? props.rating.toFixed(1) : 'NR'
})
</script>
