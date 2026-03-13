<template>
  <div class="min-h-screen bg-[#f8f9fa]">
    <Navbar />
    <main class="pt-16">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>
