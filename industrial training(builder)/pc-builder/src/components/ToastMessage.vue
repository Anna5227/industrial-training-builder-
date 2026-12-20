<script setup>
defineProps({
  message: { type: String, default: null }
})
</script>

<template>
  <transition name="fade">
    <div v-if="message" class="toast">{{ message }}</div>
  </transition>
</template>