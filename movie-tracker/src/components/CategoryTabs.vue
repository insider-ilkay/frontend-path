<template>
  <div class="flex items-center gap-2">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      @click="$emit('update:modelValue', tab.value)"
      class="px-4 py-1.5 rounded-full text-sm font-semibold border-2 transition-all duration-150"
      :style="modelValue === tab.value
        ? 'background: #032541; color: white; border-color: #032541;'
        : 'background: transparent; color: #333; border-color: #d0d0d0;'"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  tabs: Array,
  modelValue: String,
})
defineEmits(['update:modelValue'])
</script>
